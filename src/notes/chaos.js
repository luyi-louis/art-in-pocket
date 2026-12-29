// SPDX-License-Identifier: Apache-2.0
"use strict";
// Fractals

note("mandelbrot-set", [
  "Each point of this map stands for one Julia set: in one piece if the point lies in the dark heart, a dust of separate points if it does not. Robert Brooks and Peter Matelski drew the first rough picture of it in 1978, in a study of groups of Möbius maps.",
  "Adrien Douady and John Hubbard gave it its name and proved that the whole set is in one piece, against Mandelbrot's first impression. In 1991 Mitsuhiro Shishikura showed that its edge, although a line, is so crumpled that its dimension is 2, that of a surface.",
], [["Fractal aspects of the iteration of z → λz(1 − z), Benoit Mandelbrot, 1980", "https://doi.org/10.1111/j.1749-6632.1980.tb29690.x", false], ["The Hausdorff dimension of the boundary of the Mandelbrot set and Julia sets, Mitsuhiro Shishikura, 1991", "https://arxiv.org/abs/math/9201282", true], ["Unveiling the Mandelbrot set, Robert Devaney, 2006", "https://plus.maths.org/unveiling-mandelbrot-set", true]]);

note("julia-set", [
  "One point decides the shape of the whole: if the sequence that starts from zero stays bounded, the Julia set is in one piece; if it escapes, the set falls into dust.",
  "Julia, badly wounded in the First World War, went on with his research between operations, from his hospital bed. His 199 pages on iteration appeared when he was twenty-five and won him the Grand Prix of the Academy of Sciences. H. Cremer drew the first picture of such a set for a seminar in Berlin in 1925. The subject was then almost forgotten, until the computers of the 1970s.",
], [["Mémoire sur l'itération des fonctions rationnelles, Gaston Julia, 1918", "https://www.numdam.org/item/JMPA_1918_8_1__47_0/", true], ["Sur les équations fonctionnelles, Pierre Fatou, 1919", "https://www.numdam.org/item/BSMF_1919__47__161_0/", true], ["Gaston Julia, MacTutor, University of St Andrews", "https://mathshistory.st-andrews.ac.uk/Biographies/Julia/", true]]);

note("burning-ship", [
  "The absolute values cost the rule its smoothness: it no longer obeys the Cauchy–Riemann equations, which every well-behaved function of a complex number satisfies. Angles are no longer kept, so the small copies hidden in the picture are sheared and flattened, where those of Mandelbrot's set stay close to the original.",
  "The ship is only a detail, on the left of a much larger set, along the real axis. One of its two authors, Otto Rössler, had already left his name to an attractor in 1976.",
], [["The “burning ship” and its quasi-Julia sets, Michael Michelitsch and Otto Rössler, 1992", "https://doi.org/10.1016/0097-8493(92)90032-Q", false], ["Burning Ship fractal, Paul Bourke", "https://paulbourke.net/fractals/burnship/", true], ["Burning Ship fractal, Wikipedia", "https://en.wikipedia.org/wiki/Burning_Ship_fractal", true]]);

note("newton-fractal", [
  "Cayley found the answer “easy and elegant” for two roots, but wrote in March 1879 that the case of three “appears to present considerable difficulty”. The pictures show why: wherever two colours meet, all the others meet too, at every scale.",
  "The method remains an everyday tool: follow the slope down to zero, and start again from there. In 2001 John Hubbard, Dierk Schleicher and Scott Sutherland showed how to choose one set of starting points, the same for all polynomials of degree d brought to a standard size, that misses none of their roots: 1.11 d log² d points are enough.",
], [["The Newton–Fourier imaginary problem, Arthur Cayley, 1879", "https://archive.org/details/jstor-2369201", true], ["How to find all roots of complex polynomials by Newton's method, John Hubbard, Dierk Schleicher and Scott Sutherland, 2001", "https://pi.math.cornell.edu/~hubbard/NewtonInventiones.pdf", true]]);

note("lyapunov-fractal", [
  "The exponent λ tells what becomes of two almost equal populations. Below zero they end in the same cycle; above zero the gap between them grows, and nothing can be foretold. Along the diagonal, where the two rates are equal, lies the ordinary road to chaos of a single population.",
  "Mario Markus, a physicist at a Max Planck institute, published these pictures with Benno Hess, and an article in Scientific American made them known in 1991. The best-known region, drawn with the word BBBBBBAAAAAA, is called Zircon Zity.",
], [["Lyapunov exponents of the logistic map with periodic forcing, Mario Markus and Benno Hess, 1989", "https://doi.org/10.1016/0097-8493(89)90019-8", false], ["Lyapunov fractal, Wikipedia", "https://en.wikipedia.org/wiki/Lyapunov_fractal", true]]);

note("nebulabrot", [
  "Melinda Green first called this figure Ganesh, after a colleague from India had recognised the god with the head of an elephant. The artist Lori Gardi gave it the name that stayed, Buddhabrot.",
  "Short orbits alone, or long ones alone, give different pictures. Green laid three of them over one another in red, green and blue, as astronomers do with their views of nebulae: hence Nebulabrot, a name she does not much like. Seen from another side, in four dimensions, the same construction shows the tree of the logistic map.",
], [["The Buddhabrot technique, Melinda Green", "https://superliminal.com/fractals/bbrot/", true], ["Buddhabrot, Wikipedia", "https://en.wikipedia.org/wiki/Buddhabrot", true]]);

note("mandelbulb", [
  "In the plane, squaring a complex number doubles its angle. In 2007 Daniel White carried the idea into space with the two angles of a globe, longitude and latitude. The square gave little detail. Paul Nylander then tried higher powers, and buds began to grow on buds; the eighth is the one most often shown.",
  "The mathematician and novelist Rudy Rucker had imagined such an object twenty years earlier, and made it the subject of a short story in 1987, “As Above, So Below”. The computers of the time could not draw it.",
], [["The unravelling of the real 3D Mandelbrot fractal, Daniel White, 2009", "https://www.skytopia.com/project/fractal/mandelbulb.html", true], ["Mandelbulb, Wikipedia", "https://en.wikipedia.org/wiki/Mandelbulb", true]]);

note("quaternion-julia", [
  "A quaternion has four parts, and the product of two of them depends on their order. Hamilton found the rule on 16 October 1843, walking along the Royal Canal in Dublin, and carved it in the stone of Broome Bridge.",
  "Norton's program followed the surface step by step and had to keep all of it in memory. In 1989 John Hart, Daniel Sandin and Louis Kauffman sent one ray of light for each point of the picture instead, as is done here: the memory that holds the picture was then enough.",
], [["Generation and display of geometric fractals in 3-D, Alan Norton, 1982", "https://dl.acm.org/doi/10.1145/965145.801263", true], ["Ray tracing deterministic 3-D fractals, John Hart, Daniel Sandin and Louis Kauffman, 1989", "https://dl.acm.org/doi/10.1145/74334.74363", true], ["William Rowan Hamilton, MacTutor, University of St Andrews", "https://mathshistory.st-andrews.ac.uk/Biographies/Hamilton/", true]]);

note("mandelbox", [
  "In 1850 Joseph Liouville showed that space is stiffer than the plane: to keep small shapes undistorted, one may only move, turn, enlarge, reflect, or invert in a sphere. Nothing bends it as z² bends the plane. Lowe therefore folds it, so that one part comes to lie over another.",
  "For a scale between 1 and 2, or between −2 and −1, the object has a solid core. It contains approximations of many known fractals: at the scale −1.5, Koch's snowflake and Cantor's dust are among them. The same rule works in any number of dimensions.",
], [["What is a Mandelbox, Tom Lowe", "https://sites.google.com/site/mandelbox/what-is-a-mandelbox", true], ["Mandelbox, Wikipedia", "https://en.wikipedia.org/wiki/Mandelbox", true]]);

note("menger-sponge", [
  "Menger was looking for a curve that contains all the others. As the drilling goes on, the volume of the sponge falls to zero and its surface grows without limit; what is left counts as a line, and every possible curve, however branched, has a copy in it. An article of 2024 proves that every knot can be found there too.",
  "In 2014 volunteers of the MegaMenger project folded business cards into sponges drilled three times, of nearly 50,000 cards each. Built in about twenty places around the world, they would make together one sponge drilled four times.",
], [["Knots inside fractals, Joshua Broden, Malors Espinosa, Noah Nazareth and Niko Voth, 2024", "https://arxiv.org/abs/2409.03639", true], ["MegaMenger, 2014", "https://megamenger.katiesteckles.co.uk/", true], ["Menger sponge, Wikipedia", "https://en.wikipedia.org/wiki/Menger_sponge", true]]);

note("sierpinski-tetrahedron", [
  "Each step halves the volume and leaves the total area as it was. In the end neither volume nor flat face is left, only a web whose dimension is exactly 2. Its shadow is a full square along three directions at right angles to one another, and still has an area along many more.",
  "In 1915 Sierpiński wanted a curve that branches at every one of its points, and found the flat triangle from which this solid descends. Craftsmen had been there before him: the pattern appears in the inlaid marble of the Cosmati, in the thirteenth century.",
], [["Projected images of the Sierpinski tetrahedron, Hideki Tsuiki, 2022", "https://arxiv.org/abs/2205.13065", true], ["Does it look square?, Hideki Tsuiki, 2007", "https://archive.bridgesmathart.org/2007/bridges2007-277.html", true], ["Sierpinski gasket, Larry Riddle, Agnes Scott College", "https://larryriddle.agnesscott.org/ifs/siertri/siertri.htm", true]]);

note("barnsley-fern", [
  "The model was a real fern, the black spleenwort. One map draws the stem, two draw the lowest fronds, and the fourth, chosen 85 times out of 100, carries the whole plant to a slightly smaller copy of itself, one storey up.",
  "John Hutchinson had proved in 1981 that a set of shrinkings has one figure, and only one, made of its own images. Barnsley put the question the other way round: given a picture, find its maps. His company, Iterated Systems, founded in 1987, compressed photographs in this way; Microsoft's encyclopaedia Encarta used the method.",
], [["Iterated function systems and the global construction of fractals, Michael Barnsley and Stephen Demko, 1985", "https://doi.org/10.1098/rspa.1985.0057", false], ["Fractals and self similarity, John Hutchinson, 1981", "https://maths-people.anu.edu.au/~john/Assets/Research%20Papers/fractals_self-similarity.pdf", true], ["Barnsley fern, Wikipedia", "https://en.wikipedia.org/wiki/Barnsley_fern", true]]);

note("dragon-curve", [
  "Heighway studied it with Bruce Banks and William Harter when all three were physicists at NASA. Harter gave the dragon its name and put it on the cover of a booklet for a seminar on group theory. Chandler Davis and Donald Knuth published many of its properties in 1970.",
  "Folded for ever, with its two ends one unit apart, it covers an area of exactly half a square unit, and copies of it tile the plane without a gap. Its first stages mark the parts of Michael Crichton's novel Jurassic Park, upside down according to Harter: as dead dragons.",
], [["Heighway dragon, Larry Riddle, Agnes Scott College", "https://larryriddle.agnesscott.org/ifs/heighway/heighway.htm", true], ["Dragon curve, Wikipedia", "https://en.wikipedia.org/wiki/Dragon_curve", true]]);

note("apollonian-gasket", [
  "Descartes gave the equation in a letter to Princess Elisabeth of Bohemia. The chemist Frederick Soddy, a Nobel laureate, published it again in Nature in 1936, as a poem: “The Kiss Precise”.",
  "If the first four curvatures are whole numbers, so are all the others. Which ones appear? A simple rule was widely believed to give all the large ones, until a summer project of 2023 in Colorado: two students, Summer Haag and Clyde Kertzer, with James Rickards and Katherine Stange, proved that in many gaskets whole families of numbers are missing.",
], [["The local-global conjecture for Apollonian circle packings is false, Summer Haag, Clyde Kertzer, James Rickards and Katherine Stange, 2023", "https://arxiv.org/abs/2307.02749", true], ["Two students unravel a widely believed math conjecture, Quanta Magazine, 2023", "https://www.quantamagazine.org/two-students-unravel-a-widely-believed-math-conjecture-20230810/", true], ["The Kiss Precise, Frederick Soddy, 1936", "https://www.nature.com/articles/1371021a0", false]]);

note("koch-snowflake", [
  "Koch wanted a curve without a tangent at any point, built by elementary geometry alone. He drew one side, never the closed star, and his articles do not mention a snowflake. That came from New York: Edward Kasner, who taught at Columbia, pinned near his office the best drawings of his students, this one among them, perhaps as early as 1916 to 1920. The name appears in the book he wrote with James Newman in 1940.",
  "One of the drawings had 3,072 sides: the fifth stage, the one shown here at first. The dimension of the finished edge is ln 4/ln 3, about 1.26, between a line and a surface.",
], [["Who invented von Koch's snowflake curve?, Yann Demichel, 2023", "https://arxiv.org/abs/2308.15093", true], ["Koch snowflake, Larry Riddle, Agnes Scott College", "https://larryriddle.agnesscott.org/ifs/ksnow/ksnow.htm", true]]);

note("pythagoras-tree", [
  "Bosman taught mathematics and electrical engineering in the Netherlands. He drew his first tree by hand, with equal sides, on a sheet about 85 centimetres wide.",
  "Such a tree, at 45 degrees, fits exactly in a rectangle six trunks wide and four high, however many storeys it has. Each storey adds as much area as the trunk, but from the fifth on the squares begin to overlap, and the ground covered stays finite: about 14.61 times the trunk. The exact value is a fraction whose two terms have more than a hundred digits each.",
], [["Pythagorean tree, Larry Riddle, Agnes Scott College", "https://larryriddle.agnesscott.org/ifs/pythagorean/pythTree.htm", true], ["Pythagoras tree, Wikipedia", "https://en.wikipedia.org/wiki/Pythagoras_tree_(fractal)", true]]);

note("pascal-triangle", [
  "The triangle is much older than Pascal. Halāyudha explained it in India and al-Karajī in Persia in the tenth century, Jia Xian knew it in China in the eleventh. Pascal's treatise, printed in 1665 after his death, used it to solve questions of probability.",
  "Write the number of a row in binary and count its ones: 2 to that power is the number of odd entries in the row. The further down one goes, the rarer they are, so that almost every number of the triangle is even. A cellular automaton draws the same picture without any addition of large numbers.",
], [["Geometry of binomial coefficients, Stephen Wolfram, 1984", "https://content.wolfram.com/sw-publications/2020/07/geometry-binomial-coefficients.pdf", true], ["Pascal's triangle, Wikipedia", "https://en.wikipedia.org/wiki/Pascal%27s_triangle", true]]);

// Limit sets

note("limit-set", [
  "A Möbius map turns circles into circles. It is also what a movement of hyperbolic space looks like from its horizon, the plane of this picture. In the 1980s David Mumford saw that the patterns studied by Klein were a natural subject for the computer, and explored them with David Wright.",
  "Their book, Indra's Pearls, is named after the net of the god Indra, where each pearl reflects all the others. When both traces equal 2, the curve closes into the tangent circles of Apollonius. A study of groups of this kind also gave, in 1978, the first picture of the Mandelbrot set.",
], [["Non-Euclidean geometry and Indra's pearls, Caroline Series and David Wright, 2007", "https://plus.maths.org/non-euclidean-geometry-and-indras-pearls", true], ["Indra's Pearls, site of the book, David Wright", "http://klein.math.okstate.edu/IndrasPearls/", true], ["Kleinian group, Wikipedia", "https://en.wikipedia.org/wiki/Kleinian_group", true]]);

note("limit-dust", [
  "The two turns move more than the plane: Poincaré extended them to the space above it, where they become movements of hyperbolic space, and the plane is its horizon. Take one point of that space and move it by both turns in every order: its images pile up only on the horizon, and the dust is where they do.",
  "It is a Cantor set: no two of its points are joined, and yet there are as many of them as on a whole line. Groups of this kind are called Kleinian. Poincaré chose the name in honour of Felix Klein, with whom he was exchanging letters on the subject in 1881 and 1882.",
], [["Mémoire sur les groupes kleinéens, Henri Poincaré, 1883", "https://doi.org/10.1007/BF02422441", true], ["Non-Euclidean geometry and Indra's pearls, Caroline Series and David Wright, 2007", "https://plus.maths.org/non-euclidean-geometry-and-indras-pearls", true], ["Kleinian group, Wikipedia", "https://en.wikipedia.org/wiki/Kleinian_group", true]]);

// Attractors and chaos

note("clifford-attractor", [
  "Nothing is left to chance: each point fixes the next one. A sine never goes beyond 1, so the path stays for ever in a rectangle, x between ±(1 + |c|) and y between ±(1 + |d|). Within it, two neighbours soon part, and yet both end by drawing the same figure.",
  "Pickover, who worked at an IBM research centre, published many pictures of chaos in Computers, Pattern, Chaos and Beauty, in 1990. What is shown is a count: the plane is cut into a fine grid, and each cell remembers its visits. A close relative, by Peter de Jong, had appeared in Scientific American in July 1987.",
], [["Clifford attractors, Paul Bourke, 2004", "https://paulbourke.net/fractals/clifford/", true], ["Peter de Jong attractors, Paul Bourke", "https://paulbourke.net/fractals/peterdejong/", true]]);

note("lorenz-attractor", [
  "Lorenz once restarted a simulated weather from a printed page, where the numbers had three decimals; the machine worked with six. After two months of imaginary weather the two runs had nothing in common. In his talks the culprit was first the wing of a seagull, then, from 1972, that of a butterfly.",
  "The three equations describe a fluid heated from below. Ellen Fetter computed and drew the curves, on a machine the size of a desk; Margaret Hamilton, who did so before her, later led the team that wrote the flight software of Apollo. In 2002 Warwick Tucker proved that this attractor is truly strange, and not an effect of rounding.",
], [["Deterministic nonperiodic flow, Edward Lorenz, 1963", "https://journals.ametsoc.org/view/journals/atsc/20/2/1520-0469_1963_020_0130_dnf_2_0_co_2.xml", true], ["The hidden heroines of chaos, Quanta Magazine, 2019", "https://www.quantamagazine.org/the-hidden-heroines-of-chaos-20190520/", true], ["Lorenz system, Wikipedia", "https://en.wikipedia.org/wiki/Lorenz_system", true]]);

note("rossler-attractor", [
  "Art Winfree had shown Lorenz's attractor to Rössler in 1975. Rössler wanted one that the eye could follow, and thought of a rope wound several times round a nose before it falls. A single product, zx, is left in his equations.",
  "Cut the ribbon across: each passage follows from the one before by a curve with one bump, as in the logistic map. Its shape is the simplest a strange attractor can have, but its equations are not: in 1994 Julien Clinton Sprott searched by computer and found nineteen systems with fewer terms.",
], [["Rössler attractor, Christophe Letellier and Otto Rössler, 2006", "http://www.scholarpedia.org/article/Rossler_attractor", true], ["An equation for continuous chaos, Otto Rössler, 1976", "https://doi.org/10.1016/0375-9601(76)90101-8", false], ["Some simple chaotic flows, Julien Clinton Sprott, 1994", "https://sprott.physics.wisc.edu/pubs/paper212.pdf", true]]);

note("thomas-attractor", [
  "René Thomas was a geneticist in Brussels. Working out the logic of living systems led him to circuits where each element acts on the next, and to the smallest ones able to produce chaos.",
  "The drawing is the path of a grain slowed by friction in a lattice of forces that repeats without end. Above b = 1 it comes to rest at the centre. With less friction a cycle appears, then doubles again and again, until chaos sets in near b = 0.208. Without any friction the grain wanders through the whole of space, much like a speck of dust in water, although nothing in the rule is random.",
], [["Deterministic chaos seen in terms of feedback circuits, René Thomas, 1999", "https://doi.org/10.1142/S0218127499001383", false], ["Labyrinth chaos, Julien Clinton Sprott and Konstantinos Chlouverakis, 2007 (summary)", "https://sprott.physics.wisc.edu/pubs/paper302.htm", true], ["Thomas' cyclically symmetric attractor, Wikipedia", "https://en.wikipedia.org/wiki/Thomas%27_cyclically_symmetric_attractor", true]]);

note("langford-attractor", [
  "Langford was studying how a system changes its habits. His equations start from the simplest ones in which two changes meet: a balance that folds over, and a rhythm that begins by itself. One more term, the last, breaks their symmetry.",
  "The rhythm is first a closed loop. When the loop loses its hold, the path winds round it and covers a smooth ring, a torus. Pushed further, the ring locks into cycles that close after many turns, then breaks up and gives way to chaos. Emmanuel Fleurantin and Jason Mireles James followed all these stages by computer in 2019.",
], [["Numerical studies of torus bifurcations, William Langford, 1984", "https://doi.org/10.1007/978-3-0348-6256-1_19", false], ["Resonant tori, transport barriers, and chaos in a vector field with a Neimark–Sacker bifurcation, Emmanuel Fleurantin and Jason Mireles James, 2019", "https://arxiv.org/abs/1905.08828", true]]);

note("halvorsen-attractor", [
  "The message is dated 12 February 1997: “A new, simple attractor has been discovered”. It gives the three equations, the side from which to look at them, and a question: has anyone studied this class? It can still be read.",
  "The three variables play the same part: put y for x, z for y and x for z, and nothing changes. Every small volume carried by the flow shrinks at the same rate, 3a, wherever it is, so that the attractor itself has no volume. Julien Clinton Sprott gave the system a place in his book Elegant Chaos, in 2010.",
], [["Chaos in new, simple, symmetrical 3D ODE, Arne Dehli Halvorsen, 1997", "https://groups.google.com/g/sci.math/c/DFXmbItZO-I/m/KaefyC2sIGUJ", true], ["Halvorsen system, Eric Weisstein, MathWorld", "https://mathworld.wolfram.com/HalvorsenSystem.html", true]]);

note("three-body-dance", [
  "Moore found the figure eight by letting the computer reshape rough loops until their action, in the sense of mechanics, was the least. Alain Chenciner and Richard Montgomery found it again and proved in 2000 that it exists. Carles Simó's calculations show that it is stable: a small push does not undo it.",
  "Douglas Heggie and Piet Hut threw pairs of double stars at one another, in simulation, and estimated that the whole observable universe holds between one and a hundred such eights. The search of 2013 added thirteen new orbits; another, in 2017, counted 695 families.",
], [["A remarkable periodic solution of the three-body problem in the case of equal masses, Alain Chenciner and Richard Montgomery, 2000", "https://arxiv.org/abs/math/0011268", true], ["Three classes of Newtonian three-body planar periodic orbits, Milovan Šuvakov and Veljko Dmitrašinović, 2013", "https://arxiv.org/abs/1303.0181", true], ["N-body choreographies, Richard Montgomery, 2010", "http://www.scholarpedia.org/article/N-body_choreographies", true]]);

note("ikeda-map", [
  "The complex number z holds the strength of the light and its phase. At each round trip a part u of the field survives, fresh light enters, the 1 of the equation, and the medium turns the phase by an angle that depends on the brightness. The fraction describes a medium that saturates: the stronger the light, the less it still acts.",
  "A steady beam may thus come out of the ring in disorder. Ikeda, Hiroaki Daido and Okikazu Akimoto called this optical turbulence in 1980. Hyatt Gibbs and his colleagues observed it a year later, in a hybrid device with a delay in its feedback.",
], [["Multiple-valued stationary state and its instability of the transmitted light by a ring cavity system, Kensuke Ikeda, 1979", "https://doi.org/10.1016/0030-4018(79)90090-7", false], ["Global dynamical behavior of the optical field in a ring cavity, Stephen Hammel, Christopher Jones and Jerome Moloney, 1985", "https://opg.optica.org/josab/abstract.cfm?uri=josab-2-4-552", false], ["Ikeda map, Wikipedia", "https://en.wikipedia.org/wiki/Ikeda_map", true]]);

note("logistic-map", [
  "Feigenbaum met the number 4.669 on a pocket calculator, so slow that he had to guess each doubling from the ones before; the guesses showed the regular pace. He spent part of a day trying to express it with known constants, in vain.",
  "A month or so later the same number came out of another rule, a sine. Any curve with a smooth, rounded top doubles at this pace, whatever the rest of its shape: a law for a whole class of systems. Albert Libchaber and J. Maurer soon measured the signs of this doubling in a fluid heated from below, on its way to turbulence.",
], [["Universal behavior in nonlinear systems, Mitchell Feigenbaum, 1980", "https://permalink.lanl.gov/object/tr?what=info:lanl-repo/lareport/LA-UR-80-5007", true], ["Simple mathematical models with very complicated dynamics, Robert May, 1976", "https://www.nature.com/articles/261459a0", false], ["Logistic map, Wikipedia", "https://en.wikipedia.org/wiki/Logistic_map", true]]);

note("injected-laser", [
  "Three equations are enough: two for the light, its strength and its phase, and one for the stock of charges that feeds it. The authors of the model call it the most basic semiconductor laser system that shows chaos, and they checked its map against measured spectra, transition by transition.",
  "The disorder has its uses. In 2008 Atsushi Uchida and his colleagues sampled the light of two chaotic laser diodes and drew from it up to 1.7 billion random bits a second, ten times more than the physical sources known until then.",
], [["The dynamical complexity of optically injected semiconductor lasers, Sebastian Wieczorek, Bernd Krauskopf, Thomas Simpson and Daan Lenstra, 2005", "https://doi.org/10.1016/j.physrep.2005.06.003", false], ["Bifurcation transitions in an optically injected diode laser: theory and experiment, Sebastian Wieczorek and others, 2003", "https://empslocal.ex.ac.uk/people/staff/smw206/my_papers/Opt_Comm_215_p125_2003.pdf", true], ["Fast physical random bit generation with chaotic semiconductor lasers, Atsushi Uchida and others, 2008", "https://www.nature.com/articles/nphoton.2008.227", false]]);

note("standard-map", [
  "For weak kicks, unbroken curves cross the picture from side to side and stop every path that would climb. The last of them, whose rotation number is tied to the golden ratio, breaks at K = 0.971635, a value found by John Greene in 1979. Beyond, chaos is open from bottom to top.",
  "Many systems reduce to this map near a resonance: particles in accelerators, plasma held in magnetic traps, even the motion of Halley's comet. With atoms cooled by laser and kicked by flashes of a standing wave of light, the group of Mark Raizen built its quantum version.",
], [["Chirikov standard map, Boris Chirikov and Dima Shepelyansky, 2008", "http://www.scholarpedia.org/article/Chirikov_standard_map", true], ["A method for determining a stochastic transition, John Greene, 1978", "https://www.osti.gov/servlets/purl/6191337", true], ["A universal instability of many-dimensional oscillator systems, Boris Chirikov, 1979", "https://doi.org/10.1016/0370-1573(79)90023-1", false]]);

note("double-pendulum", [
  "Energy draws the calm heart: let go from rest with 2 cos θ₁ + cos θ₂ above 1, neither arm can ever pass over the top. Outside it, the time before the first somersault makes a fractal.",
  "Bernoulli found that every small swing is the sum of two simple ones, the weights moving together or against each other: the first normal modes ever described. Large swings are another matter. On a real pendulum, in 1992, Troy Shinbrot and his colleagues found that a small error grows by a factor of roughly two thousand in one second.",
], [["The double pendulum fractal, Jeremy Heyl, 2008", "https://www.famaf.unc.edu.ar/~vmarconi/fiscomp/Double.pdf", true], ["Chaos in a double pendulum, Troy Shinbrot, Celso Grebogi, Jack Wisdom and James Yorke, 1992", "https://hal.science/hal-01403609", true], ["The ups and downs of the compound double pendulum, David Nolte, 2020", "https://galileo-unbound.blog/2020/10/18/the-ups-and-downs-of-the-compound-double-pendulum/", true]]);

note("magnetic-pendulum", [
  "Friction always brings the ball to rest, and the law of its motion holds no chance at all. But near a border the smallest change at the start changes the end, and a finer measurement hardly improves the forecast.",
  "In 2013 Adilson Motter, Márton Gruiz, György Károlyi and Tamás Tél showed that this chaos is of a kind of its own. Nothing here can wander for ever: the longer one waits, the faster the last undecided paths settle. The borders look like fractals at the scales one can draw, and yet their true dimension is that of an ordinary border.",
], [["Doubly transient chaos: the generic form of chaos in autonomous dissipative systems, Adilson Motter, Márton Gruiz, György Károlyi and Tamás Tél, 2013", "https://arxiv.org/abs/1310.4209", true]]);

// Physics and nature

note("turing-patterns", [
  "Spreading usually evens things out. Turing's idea was that it can do the opposite, when two substances react and one of them travels faster; he offered it as a way for a uniform embryo to acquire a pattern. Nobody saw it happen beyond doubt until 1990, when Patrick De Kepper and his colleagues obtained a chemical pattern that stayed in place.",
  "The stripes of the marine angelfish rearrange as it grows, as such a model foretells, Shigeru Kondo and Rihito Asai showed in 1995. In the model drawn here John Pearson saw, in 1993, spots that divide in two like cells.",
], [["The chemical basis of morphogenesis, Alan Turing, 1952", "https://doi.org/10.1098/rstb.1952.0012", false], ["Complex patterns in a simple system, John Pearson, 1993", "https://arxiv.org/abs/patt-sol/9304003", true], ["A reaction–diffusion wave on the skin of the marine angelfish Pomacanthus, Shigeru Kondo and Rihito Asai, 1995", "https://www.nature.com/articles/376765a0", false]]);

note("hydrogen-orbitals", [
  "The dark lines are places where the electron is never found. There are n − 1 such surfaces in all: ℓ of them pass through the nucleus, planes or cones, and the others are spheres around it.",
  "In hydrogen, to a very good approximation, the energy depends on n alone, so that n² of these shapes share the same one. In 2013 Aneta Stodolna and her colleagues tore the electrons from hydrogen atoms in an electric field and sent them on to a detector: there, enlarged to a size that can be measured, were the dark rings of the wave itself.",
], [["Quantisierung als Eigenwertproblem, Erwin Schrödinger, 1926", "https://doi.org/10.1002/andp.19263840404", false], ["Hydrogen atoms under magnification, Aneta Stodolna and others, 2013", "https://hal.science/hal-03055046", true], ["Hydrogen atom, Wikipedia", "https://en.wikipedia.org/wiki/Hydrogen_atom", true]]);

note("chladni-figures", [
  "Robert Hooke had already seen such lines in 1680, with flour on a glass plate stroked by a violin bow. Chladni showed his in Paris in 1808. Sophie Germain was the only one to enter the first two contests; at the third she won the medal, a kilogram of gold, and did not come to the ceremony.",
  "For a square plate with free edges no exact formula is known. In 1909 Walther Ritz came close by adding up well-chosen simple shapes, a few months before he died at the age of 31. His method is one of the foundations of modern engineering computation.",
], [["Chladni figures and the Tacoma bridge, Martin Gander and Felix Kwok, 2012", "https://doi.org/10.1137/10081931X", false], ["Sophie Germain, MacTutor, University of St Andrews", "https://mathshistory.st-andrews.ac.uk/Biographies/Germain/", true], ["Ernst Chladni, Wikipedia", "https://en.wikipedia.org/wiki/Ernst_Chladni", true]]);

note("twisted-light", [
  "On the axis every phase would have to be present at once, so the light must vanish there: hence the dark centre. Each photon of such a beam carries an orbital angular momentum ℓħ, whatever its polarisation. The beam can therefore turn a small particle held in optical tweezers. With a share of the opposite twist, 2ℓ petals appear.",
  "ℓ may be any whole number, so that many beams can travel together and still be told apart: in 2013 links of this kind passed a terabit a second. In 2016 the group of Anton Zeilinger made photons with more than 10,000 ħ.",
], [["Orbital angular momentum of light and the transformation of Laguerre-Gaussian laser modes, Les Allen, Marco Beijersbergen, Robert Spreeuw and Han Woerdman, 1992", "https://doi.org/10.1103/PhysRevA.45.8185", false], ["Orbital angular momentum: origins, behavior and applications, Alison Yao and Miles Padgett, 2011", "https://eprints.gla.ac.uk/67185/", true], ["Optical vortices 30 years on, Yijie Shen and others, 2019", "https://www.nature.com/articles/s41377-019-0194-2", true]]);

note("laser-modes", [
  "A mode is a pattern that comes back to itself after a round trip. In the same issue of the same journal, Gardner Fox and Tingye Li let a wave bounce 300 times between two mirrors, in an IBM 704 computer, and saw it settle into a fixed shape.",
  "Boyd and Gordon gave the formula for curved mirrors: a Gaussian times two Hermite polynomials. Between spherical mirrors the frequency depends on m and n only through their sum, because of the phase each mode gains near the focus. The modes (m, n) and (n, m) thus have the same frequency, until a slight astigmatism parts them and they beat.",
], [["Confocal multimode resonator for millimeter through optical wavelength masers, Gary Boyd and James Gordon, 1961", "https://archive.org/details/bstj40-2-489", true], ["Resonant modes in a maser interferometer, Gardner Fox and Tingye Li, 1961", "https://archive.org/details/bstj40-2-453", true], ["Hermite–Gaussian modes, RP Photonics Encyclopedia", "https://www.rp-photonics.com/hermite_gaussian_modes.html", true]]);

note("fibre-modes", [
  "The number V compares the core with the wavelength. Below 2.405 a single shape is left, in its two polarisations: this is the single-mode fibre. Far above, about V²/2 of them travel together, each at its own speed.",
  "Gloge's simple formulas hold because core and cladding are almost the same glass. When Charles Kao took up the question, one per cent of the light was left after twenty metres. In 1966 he and George Hockham showed that the impurities of the glass were to blame, not the principle; 95 per cent now remains after a kilometre. Kao received the Nobel Prize in 2009.",
], [["Weakly guiding fibers, Detlef Gloge, 1971", "https://doi.org/10.1364/AO.10.002252", false], ["LP modes, RP Photonics Encyclopedia", "https://www.rp-photonics.com/lp_modes.html", true], ["The masters of light, popular information, Nobel Prize in Physics 2009", "https://www.nobelprize.org/prizes/physics/2009/popular-information/", true]]);

note("waves-that-meet", [
  "Young showed this pattern to his audience in a glass tank of water lit by a candle from below, and claimed the same law for light: two rays may destroy each other. Light added to light can make darkness.",
  "He was fiercely attacked, without a signature, in the Edinburgh Review; the author was Henry Brougham, one of its founders. Young was a physician, and also helped to decipher the Rosetta Stone. Away from its source each wave weakens as one over the square root of the distance, since the same energy is spread over a longer and longer circle.",
], [["On the theory of light and colours, Thomas Young, 1802", "https://www.gutenberg.org/ebooks/79490", true], ["Experiments and calculations relative to physical optics, Thomas Young, 1804", "https://zenodo.org/records/1432310", true], ["Young's interference experiment, Wikipedia", "https://en.wikipedia.org/wiki/Young%27s_interference_experiment", true]]);

note("star-spikes", [
  "The two spikes of a side lie at right angles to it. With an even number of sides, those of opposite sides fall on one another: six sides, six spikes. With an odd number they do not: five sides, ten spikes. A photographer can count the blades of the diaphragm in this way.",
  "The James Webb telescope, with its hexagonal mirrors, gives each star six large spikes, and two faint ones due to the struts that hold the small mirror. In the Hubble telescope the opening is round; its four spikes come from the supports alone.",
], [["Webb's diffraction spikes, NASA", "https://science.nasa.gov/asset/webb/webbs-diffraction-spikes/", true], ["Diffraction spike, Wikipedia", "https://en.wikipedia.org/wiki/Diffraction_spike", true]]);

note("cup-caustic", [
  "Huygens saw it “in smoke, or in flying dust, when a concave mirror is held opposite the sun”, and recognised the curve traced by a point of a circle rolling on another. Jacob and Johann Bernoulli found the cardioid in 1692, for a lamp on the rim.",
  "Such a bright edge is called a caustic. Rays alone would make it infinitely bright; waves decide what is really seen, as George Airy showed in 1838. The rainbow is a caustic too, and so are the dancing lines at the bottom of a pool. Only a few shapes withstand a small disturbance, and the point of this curve, the cusp, is one of them.",
], [["Treatise on light, Christiaan Huygens, 1690", "https://www.gutenberg.org/ebooks/14725", true], ["Catastrophe optics: morphologies of caustics and their diffraction patterns, Michael Berry and Colin Upstill, 1980", "https://michaelberryphysics.wordpress.com/wp-content/uploads/2022/02/berry089-1.pdf", true], ["Nephroid, MacTutor, University of St Andrews", "https://mathshistory.st-andrews.ac.uk/Curves/Nephroid/", true]]);

note("field-lines", [
  "Faraday wrote of “lines of inductive force” between electrified bodies in 1837, and warned his readers: “The lines are imaginary”. They show the direction of the push on a small charge.",
  "Their spacing is trusted to show its strength, but on a sheet of paper this fails for point charges, as Alan Wolf, Stephen Van Hook and Eric Weeks showed in 1996: a flat cut through a field in space makes the lines crowd together where they should not. It works for the law used here, one over the distance, which is that of long charged wires seen end on.",
], [["Experimental researches in electricity, volume 1, eleventh series, Michael Faraday, 1837", "https://www.gutenberg.org/ebooks/14986", true], ["Electric field line diagrams don't work, Alan Wolf, Stephen Van Hook and Eric Weeks, 1996", "https://doi.org/10.1119/1.18237", false]]);

note("colliding-galaxies", [
  "Many astronomers doubted that plain gravity could draw such thin threads. The Toomre brothers rebuilt four real pairs, among them the Mice and the Antennae, with this rule alone. In 1941 Erik Holmberg had done without a computer: 37 light bulbs stood for the stars of each galaxy, and their light for gravity, since both fade as the square of the distance.",
  "Will our own galaxy merge with Andromeda? This was commonly taken for granted. In 2025 Till Sawala and his colleagues put the chance at about one in two over the next ten billion years.",
], [["Galactic bridges and tails, Alar and Juri Toomre, 1972", "https://articles.adsabs.harvard.edu/pdf/1972ApJ...178..623T", true], ["No certainty of a Milky Way–Andromeda collision, Till Sawala and others, 2025", "https://www.nature.com/articles/s41550-025-02563-1", true]]);

note("black-hole", [
  "Luminet had the paths of the light computed from punched cards on an IBM 7040, then drew the picture by hand: thousands of dots of Indian ink on negative paper, closer together where the disc is brighter.",
  "The disc stops at 6 GM/c²: nearer, no circular orbit is stable and the gas falls in at once. The dark spot is not the hole itself but its shadow, 2.6 times as wide, for light that comes too close does not return. In 2019 the Event Horizon Telescope showed such a shadow in the galaxy M87, with its bright ring stronger on one side: a mass of 6.5 billion suns.",
], [["Image of a spherical black hole with thin accretion disk, Jean-Pierre Luminet, 1979", "https://articles.adsabs.harvard.edu/pdf/1979A%26A....75..228L", true], ["An illustrated history of black hole imaging, Jean-Pierre Luminet, 2019", "https://arxiv.org/abs/1902.11196", true], ["First M87 Event Horizon Telescope results, I, Event Horizon Telescope Collaboration, 2019", "https://arxiv.org/abs/1906.11238", true]]);

note("particle-collision", [
  "The curve gives the momentum of a particle, and the side to which it turns gives the sign of its charge; neutral particles leave no track. In 1932 Carl Anderson photographed the track of an electron that turned the wrong way in a magnet: it was the positron, the first particle of antimatter.",
  "At CERN, bunches of a hundred billion protons cross every 25 nanoseconds, and about 1.5 billion collisions a second take place in the two largest detectors. The energy of one of them, 13.6 TeV, is about two microjoules: that of a grain of rice falling from one centimetre. But only two protons carry it.",
], [["The CMS experiment at the CERN LHC, CMS Collaboration, 2008", "https://iopscience.iop.org/article/10.1088/1748-0221/3/08/S08004", true], ["The Large Hadron Collider, CERN", "https://home.cern/science/accelerators/large-hadron-collider/", true], ["Positron, Wikipedia", "https://en.wikipedia.org/wiki/Positron", true]]);

note("excitable-spirals", [
  "Belousov saw a solution turn from yellow to clear and back again, over and over. Twice he was refused publication, because he could not explain it; his report came out in 1959, in a publication without referees. The young Zhabotinsky took up the work in 1961, and the West heard of it at a conference in Prague in 1968.",
  "Two of these waves that collide destroy each other, since each leaves behind it a zone that must rest. In 1992 Jorge Davidenko and his colleagues filmed the same spirals in heart muscle, turning three to five times faster than the normal beat: a likely source of the most dangerous disorders of its rhythm.",
], [["Belousov–Zhabotinsky reaction, Anatol Zhabotinsky, 2007", "http://www.scholarpedia.org/article/Belousov-Zhabotinsky_reaction", true], ["Barkley model, Dwight Barkley, 2008", "http://www.scholarpedia.org/article/Barkley_model", true], ["Stationary and drifting spiral waves of excitation in isolated cardiac muscle, Jorge Davidenko and others, 1992", "https://www.nature.com/articles/355349a0", false]]);

note("ising-model", [
  "Lenz gave the problem to his student Ising, who solved it for a single line of magnets: no order ever sets in, at any temperature above zero. He expected the same in space, and was wrong. Rudolf Peierls proved in 1936 that a plane is enough for order to appear, and Onsager found the exact temperature.",
  "Dismissed from his school in 1933 because he was Jewish, Ising reached New York only in 1947, and taught in Illinois until he retired. His model now serves far beyond magnets, wherever neighbours influence one another. In three dimensions nobody has solved it exactly.",
], [["The fate of Ernst Ising and the fate of his model, Thomas Ising, Reinhard Folk, Ralph Kenna, Bertrand Berche and Yurij Holovatch, 2017", "https://arxiv.org/abs/1706.01764", true], ["Crystal statistics I, Lars Onsager, 1944", "https://doi.org/10.1103/PhysRev.65.117", false], ["Ising model, Wikipedia", "https://en.wikipedia.org/wiki/Ising_model", true]]);

note("ginzburg-landau", [
  "Near the point where a rhythm is born, the details of the system no longer count: chemistry, fluids and lasers of wide aperture all obey this one equation. With its complex numbers it was put forward in 1971 by Alan Newell and John Whitehead, and derived for flowing fluids by Keith Stewartson and Trevor Stuart; Kuramoto and T. Tsuzuki brought it to chemical clocks in 1974.",
  "Everything depends on b and c. When 1 + bc is negative, no regular wave is stable any more, and the sheet falls into turbulence. At the points where the hours meet, the strength is zero: the clock there has stopped.",
], [["The world of the complex Ginzburg–Landau equation, Igor Aranson and Lorenz Kramer, 2002", "https://arxiv.org/abs/cond-mat/0106115", true], ["Ginzburg–Landau equation, Wikipedia", "https://en.wikipedia.org/wiki/Ginzburg%E2%80%93Landau_equation", true]]);

note("quantum-slits", [
  "Richard Feynman saw in this experiment “the only mystery” of quantum mechanics. Each electron arrives whole, as one dot in one place; the stripes appear only when thousands of dots have gathered. Close all the slits but one, and they vanish.",
  "Jönsson did it for his thesis in Tübingen, by night. In 2013 Roger Bach, Damian Pope, Sy-Hwang Liou and Herman Batelaan repeated Feynman's version step by step, with slits 62 nanometres wide and a mask to close them. Molecules of 2,000 atoms were seen to interfere in the same way in 2019.",
], [["Controlled double-slit electron diffraction, Roger Bach, Damian Pope, Sy-Hwang Liou and Herman Batelaan, 2013", "https://iopscience.iop.org/article/10.1088/1367-2630/15/3/033018", true], ["Elektroneninterferenzen an mehreren künstlich hergestellten Feinspalten, Claus Jönsson, 1961", "https://doi.org/10.1007/BF01342460", false], ["Quantum superposition of molecules beyond 25 kDa, Yaakov Fein and others, 2019", "https://www.nature.com/articles/s41567-019-0663-9", false]]);

note("snow-crystal", [
  "Kepler thought of cannonballs, which also pile up in hexagons. His other guess in the same booklet, that no pile of balls is denser than the greengrocer's, had to wait until 1998 for a proof, by Thomas Hales, and until 2014 for a check of every step by computer.",
  "Ukichiro Nakaya grew the first artificial snow crystal in 1936 and showed that temperature and damp decide the shape: plates, needles, columns or stars. Every branch of a flake meets the same air at the same moment, and so all six grow alike.",
], [["A local cellular model for snow crystal growth, Clifford Reiter, 2005", "https://doi.org/10.1016/j.chaos.2004.06.071", false], ["Snow crystals, Kenneth Libbrecht, 2019", "https://arxiv.org/abs/1910.06389", true], ["Snowflake science, Kenneth Libbrecht, SnowCrystals.com", "https://www.snowcrystals.com/science/science.html", true]]);

note("random-coral", [
  "A grain on its way at random has little chance of reaching the bottom of a bay before it touches a headland. Whatever sticks out grows faster and hides the rest. Witten and Sander wanted to explain the clusters formed by metal particles; the same branches appear in copper deposited by a current, and in the marks that a high voltage burns into plastic.",
  "The rule takes one line, yet it resists mathematics. The dimension 1.71 comes from the computer: forty years of work have given no rigorous proof of it.",
], [["Diffusion-limited aggregation, a kinetic critical phenomenon, Thomas Witten and Leonard Sander, 1981", "https://doi.org/10.1103/PhysRevLett.47.1400", false], ["The dimension of diffusion limited aggregates grown on a line, Eviatar Procaccia and Itamar Procaccia, 2020", "https://arxiv.org/abs/2010.05709", true], ["Diffusion-limited aggregation, Wikipedia", "https://en.wikipedia.org/wiki/Diffusion-limited_aggregation", true]]);

note("sandpile", [
  "Bak, Tang and Wiesenfeld let grains fall one by one. The pile finds by itself the state where the next grain may move nothing, or set off an avalanche of any size: they called this self-organised criticality.",
  "Dhar proved that the order of the topplings does not matter: the final carpet is always the same. Wesley Pegden and Charles Smart showed in 2011 that, with more and more grains, it tends to one limiting picture. With Lionel Levine they then found, within its patterns, the circles of Apollonius's gasket.",
], [["Self-organized criticality: an explanation of the 1/f noise, Per Bak, Chao Tang and Kurt Wiesenfeld, 1987", "https://doi.org/10.1103/PhysRevLett.59.381", false], ["Apollonian structure in the Abelian sandpile, Lionel Levine, Wesley Pegden and Charles Smart, 2012", "https://arxiv.org/abs/1208.4839", true], ["What is a sandpile?, Lionel Levine and James Propp, 2010", "https://lionellevine.github.io/what-is-a-sandpile.pdf", true]]);

note("cellular-automaton", [
  "Rule 30 is entirely determined, and yet its middle column passes many tests of randomness; the program Mathematica drew its random whole numbers from it. A prize of 30,000 dollars waits for whoever answers three questions about this column. Similar patterns grow on the shell of the cone snail Conus textile, and rule 30 decorates the walls of Cambridge North station.",
  "Rule 90 draws Pascal's triangle modulo two. Rule 110 can carry out any calculation a computer can, if its first line is well chosen: Wolfram guessed it in 1985, and Cook proved it.",
], [["Universality in elementary cellular automata, Matthew Cook, 2004", "https://www.complex-systems.com/abstracts/v15_i01_a01/", true], ["Statistical mechanics of cellular automata, Stephen Wolfram, 1983", "https://doi.org/10.1103/RevModPhys.55.601", false], ["The rule 30 prizes, Wolfram Foundation", "https://www.rule30prize.org/", true]]);
