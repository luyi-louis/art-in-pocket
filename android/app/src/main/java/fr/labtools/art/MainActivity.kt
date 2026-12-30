// SPDX-License-Identifier: Apache-2.0
package fr.labtools.art

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.ContentValues
import android.content.Intent
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.media.MediaScannerConnection
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.view.View
import android.view.WindowInsets
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.window.OnBackInvokedDispatcher
import java.io.ByteArrayInputStream
import java.io.File
import java.io.IOException
import java.io.OutputStream

private const val ORIGIN = "https://art.invalid/"

/** One screen: the packaged page. It is served from the assets under a name that exists nowhere, and nothing else is ever loaded. */
open class MainActivity : Activity() {
    private lateinit var page: WebView
    private lateinit var frame: FrameLayout
    private var foot = Color.WHITE // under the page: the colour of its tabs, --surface in app.css

    @SuppressLint("SetJavaScriptEnabled") // Only the packaged page runs; its one way out is Device, which writes a picture.
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        frame = object : FrameLayout(this) {
            private val ink = Paint()
            override fun dispatchDraw(canvas: Canvas) { ink.color = foot; canvas.drawRect(0f, (height - paddingBottom).toFloat(), width.toFloat(), height.toFloat(), ink); super.dispatchDraw(canvas) }
        }
        page = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true // pictures kept, theme
            settings.blockNetworkLoads = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.textZoom = (100 * resources.configuration.fontScale).toInt()
            addJavascriptInterface(Device(), "Device")
            webViewClient = PackagedPage()
            webChromeClient = Bars()
        }
        frame.addView(page)
        setContentView(frame)
        if (Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false
        paintBars(resources.getBoolean(R.bool.dark))
        frame.setOnApplyWindowInsetsListener { view, insets ->
            if (Build.VERSION.SDK_INT >= 30) {
                val i = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout() or WindowInsets.Type.ime())
                view.setPadding(i.left, i.top, i.right, i.bottom)
                WindowInsets.CONSUMED
            } else insets
        }
        if (Build.VERSION.SDK_INT >= 33) onBackInvokedDispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, ::goBack)
        prepare(page)
        if (state == null || page.restoreState(state) == null) page.loadUrl(ORIGIN + "index.html")
    }

    /** Before the page is loaded: another edition of the application may add to it. Nothing here. */
    protected open fun prepare(page: WebView) {}

    /** The page tells its theme through its title. */
    protected open inner class Bars : WebChromeClient() {
        override fun onReceivedTitle(view: WebView, title: String) { if ('|' in title) paintBars(title.endsWith("dark")) }
    }

    override fun onSaveInstanceState(state: Bundle) { super.onSaveInstanceState(state); page.saveState(state) }

    override fun onPause() { super.onPause(); page.onPause() }

    override fun onResume() { super.onResume(); page.onResume() }

    override fun onDestroy() { frame.removeAllViews(); page.destroy(); super.onDestroy() }

    @SuppressLint("GestureBackNavigation") // from Android 13 on, the callback registered above takes over
    @Deprecated("Called up to Android 12 only")
    override fun onBackPressed() = goBack()

    private fun goBack() { if (page.canGoBack()) page.goBack() else finish() }

    private fun paintBars(dark: Boolean) {
        val paper = Color.parseColor(if (dark) "#121614" else "#f4f0e5"); foot = Color.parseColor(if (dark) "#1a1f1d" else "#fcf7ec")
        frame.setBackgroundColor(paper); page.setBackgroundColor(paper); frame.invalidate()
        @Suppress("DEPRECATION")
        window.decorView.systemUiVisibility = if (dark) 0 else View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
        if (Build.VERSION.SDK_INT < 35) @Suppress("DEPRECATION") { window.statusBarColor = paper; window.navigationBarColor = foot }
    }

    /** Writes one picture, piece by piece, into Pictures/Art in Pocket. Before Android 10, that folder asks for a permission: the picture stays in the application's own folder, which file managers show. */
    private inner class Device {
        private var at: Uri? = null
        private var file: File? = null
        private var out: OutputStream? = null

        @JavascriptInterface
        fun open(name: String): Boolean = attempt {
            drop()
            if (!NAME.matches(name)) return@attempt false
            if (Build.VERSION.SDK_INT >= 29) {
                val row = ContentValues().apply {
                    put(MediaStore.Images.Media.DISPLAY_NAME, name); put(MediaStore.Images.Media.MIME_TYPE, "image/png")
                    put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Art in Pocket"); put(MediaStore.Images.Media.IS_PENDING, 1)
                }
                at = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, row)
                out = at?.let { contentResolver.openOutputStream(it) }
            } else {
                file = getExternalFilesDir(Environment.DIRECTORY_PICTURES)?.let { File(it, name) }
                out = file?.outputStream()
            }
            out != null
        }

        @JavascriptInterface
        fun write(part: String): Boolean = attempt { val to = out ?: return@attempt false; to.write(Base64.decode(part, Base64.DEFAULT)); true }

        @JavascriptInterface
        fun close(): Boolean = attempt {
            val to = out ?: return@attempt false
            to.close(); out = null
            at?.let { if (Build.VERSION.SDK_INT >= 29) contentResolver.update(it, ContentValues().apply { put(MediaStore.Images.Media.IS_PENDING, 0) }, null, null) }
            file?.let { MediaScannerConnection.scanFile(this@MainActivity, arrayOf(it.path), arrayOf("image/png"), null) }
            at = null; file = null; true
        }

        /** Half a picture is not left behind. */
        private fun drop() { try { out?.close() } catch (_: IOException) { /* being dropped */ }; at?.let { contentResolver.delete(it, null, null) }; file?.delete(); out = null; at = null; file = null }

        private fun attempt(work: () -> Boolean): Boolean = try { work() } catch (_: IOException) { drop(); false } catch (_: IllegalArgumentException) { drop(); false } catch (_: IllegalStateException) { drop(); false } catch (_: SecurityException) { drop(); false }
    }

    private inner class PackagedPage : WebViewClient() {
        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
            val url = request.url.toString().substringBefore('#').substringBefore('?')
            val type = TYPES[url.substringAfterLast('.')]
            if (request.method == "GET" && url.startsWith(ORIGIN) && type != null) try {
                return WebResourceResponse(type, "utf-8", assets.open(url.removePrefix(ORIGIN)))
            } catch (_: IOException) { /* not packaged: refused below */ }
            return WebResourceResponse("text/plain", "utf-8", 404, "Not packaged", emptyMap(), ByteArrayInputStream(ByteArray(0)))
        }

        /** The pages of the projects thanked, when touched, open in the phone's browser. */
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            val url = request.url.toString()
            if (url.startsWith(ORIGIN)) return false
            if (OUTSIDE.any(url::startsWith) && request.hasGesture()) try {
                startActivity(Intent(Intent.ACTION_VIEW, request.url))
            } catch (_: ActivityNotFoundException) { /* no browser on this phone */ }
            return true
        }
    }

    private companion object {
        val NAME = Regex("[a-z0-9-]{1,120}\\.png")
        val OUTSIDE = listOf("https://", "http://") // the articles under the figures: handed to the browser, never opened here
        val TYPES = mapOf("html" to "text/html", "js" to "text/javascript", "css" to "text/css", "woff2" to "font/woff2", "webp" to "image/webp")
    }
}
