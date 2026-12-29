// SPDX-License-Identifier: Apache-2.0
plugins { id("com.android.application") }

android {
    namespace = "fr.labtools.art"
    compileSdk = 37
    defaultConfig {
        applicationId = "fr.labtools.art"
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "0.1.0"
    }
    // The page is packaged as it stands in ../src: one copy, nothing to keep in step.
    sourceSets["main"].assets.directories.add(rootDir.parentFile.resolve("src").path)
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    lint { abortOnError = true }
}

base { archivesName = "art-in-pocket-${android.defaultConfig.versionName}" }
