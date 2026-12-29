// SPDX-License-Identifier: Apache-2.0
"use strict";

// Surfaces

note("mobius-band", [
  "The band is older than its name. A Roman mosaic of the third century, found at Sentinum, shows the god Aion standing in a twisted ring that carries the zodiac. Cut along its middle line, a paper band does not fall into two: it becomes one longer band, with two faces and four half-twists.",
  "How short can the strip be? Richard Schwartz proved in 2023 that a smooth paper band must be more than √3 times as long as it is wide. This settled a conjecture made in 1977. At the limit, the paper folds flat into an equilateral triangle."
], [
  ["The Optimal Paper Moebius Band, Richard Evan Schwartz, 2023", "https://arxiv.org/abs/2308.12641", true],
  ["Möbius strips before Möbius: topological hints in ancient representations, Julyan Cartwright and Diego González, 2016", "https://arxiv.org/abs/1609.07779", true]
]);

note("gyroid", [
  "Schoen described it in a NASA report. He chose the name for the twist of its two mazes, which are mirror images of each other. The proof that the surface never cuts itself came in 1996, from Karsten Große-Brauckmann and Meinhard Wohlgemuth.",
  "In the wing scales of five species of butterfly, X-rays showed a single maze of chitin in air: a photonic crystal, which gives the wing its colour. The cell first folds its membranes into two mazes, then fills only one of them.",
  "The equation with sines is a very close approximation of the minimal surface, not the surface itself."
], [
  ["Infinite periodic minimal surfaces without self-intersections, Alan Schoen, 1970", "https://ntrs.nasa.gov/citations/19700020472", true],
  ["Structure, function, and self-assembly of single network gyroid photonic crystals in butterfly wing scales, Vinodkumar Saranathan and others, 2010", "https://doi.org/10.1073/pnas.0909616107", true]
]);

note("klein-bottle", [
  "Klein described it as a piece of rubber tube: turn one end inside out, pass it through the tube itself, and join it to the other end. The name seems to come from a confusion between two German words, Fläche, a surface, and Flasche, a bottle.",
  "Cut along its plane of symmetry, it gives two Möbius bands, mirror images of each other. In four dimensions it no longer has to cross itself.",
  "Six colours are enough for any map drawn on it. It is the only exception to Heawood's formula, which announces seven."
], [
  ["On Riemann's Theory of Algebraic Functions and their Integrals, Felix Klein, 1882, translated by Frances Hardcastle, 1893", "https://www.gutenberg.org/ebooks/36959", true],
  ["Klein bottle, Robert Ferréol, Mathcurve", "https://mathcurve.com/surfaces.gb/klein/klein.shtml", true]
]);

note("boys-surface", [
  "Three sheets cross at a single point, and the whole has a threefold symmetry. The first parametrisation came only in 1978, from Bernard Morin, a geometer blind since the age of six. The surface also serves as a half-way stage when a sphere is turned inside out.",
  "The form of Bryant and Kusner is the one that bends least: it has the smallest elastic energy, in the sense of Willmore. A model of it has stood since 1991 in front of the library of the mathematics institute of Oberwolfach, in Germany. It was a gift of Mercedes-Benz."
], [
  ["Über die Curvatura integra und die Topologie geschlossener Flächen, Werner Boy, 1903 (in German)", "https://zenodo.org/records/2131782", true],
  ["The Boy surface at Oberwolfach, Mathematisches Forschungsinstitut Oberwolfach", "https://www.mfo.de/about-the-institute/history/boy-surface", true]
]);

note("enneper-surface", [
  "Its two faces are alike: a half-turn exchanges them. Enneper's own surface is the one with k = 1. Near the centre it looks like a saddle; further out it cuts itself. Its total curvature is −4π, and only one other complete minimal surface has this value, the catenoid, as Robert Osserman proved.",
  "On it, the curves at a constant distance from the centre have the shape of the seam of a tennis ball. Yet a wire of this shape, dipped in soap, does not give the Enneper surface when the piece is large: two other films, mirror images of each other, have a smaller area."
], [
  ["Complete embedded minimal surfaces of finite total curvature, David Hoffman and Hermann Karcher, 1995", "https://arxiv.org/abs/math/9508213", true],
  ["Enneper surface, Robert Ferréol, Mathcurve, 2017", "https://mathcurve.com/surfaces.gb/enneper/enneper.shtml", true]
]);

note("calabi-yau", [
  "A Calabi–Yau space is curved, and yet its Ricci curvature is zero everywhere. Calabi asked whether such spaces exist; Yau proved it. In 1985 Philip Candelas, Gary Horowitz, Andrew Strominger and Edward Witten found that the six hidden dimensions of string theory can take this form.",
  "The picture is a surface cut out of such a space, for n = 5. It is sewn from n² patches, twenty-five in this case. The equation is also the one of Fermat's last theorem: for n greater than 2, no fraction satisfies it, apart from the solutions that contain a zero."
], [
  ["A Construction for Computer Visualization of Certain Complex Curves, Andrew Hanson, 1994", "https://homes.luddy.indiana.edu/hansona/papers/CP2-94.pdf", true],
  ["The Calabi-Yau Landscape: from Geometry, to Physics, to Machine-Learning, Yang-Hui He, 2018", "https://arxiv.org/abs/1812.02893", true]
]);

note("costa-surface", [
  "Before it, the plane and the catenoid were the only complete minimal surfaces of finite total curvature known not to cut themselves. Costa found the equations in 1982; the proof that the surface never meets itself came three years later.",
  "It is a torus from which three points have been removed. Each of them becomes an end that runs to infinity. Two straight lines lie on the surface and cross at right angles in the middle plane. Mirrors and half-turns cut the whole into eight equal pieces. A whole family followed, with more and more handles."
], [
  ["Example of a complete minimal immersion in R³ of genus one and three embedded ends, Celso Costa, 1984", "https://doi.org/10.1007/BF02584707", false],
  ["Complete embedded minimal surfaces of finite total curvature, David Hoffman and Hermann Karcher, 1995", "https://arxiv.org/abs/math/9508213", true]
]);

note("sea-shell", [
  "Descartes described the logarithmic spiral in 1638. Moseley measured it on shells, and D'Arcy Thompson made it known. Raup was the first to draw shells with a computer, which also shows the forms that no animal has taken.",
  "The shell grows only along the edge of its opening. The pattern of colours is therefore a record in time, one line after another. Two substances that react and spread, one that activates the pigment and one that it uses up, are enough to draw stripes. The triangles of the marble cone need more: a second process that governs the first."
], [
  ["On the geometrical forms of turbinated and discoid shells, Henry Moseley, 1838", "https://doi.org/10.1098/rstl.1838.0018", false],
  ["Modeling seashells, Deborah Fowler, Hans Meinhardt and Przemyslaw Prusinkiewicz, 1992", "https://algorithmicbotany.org/papers/shells.sig92.pdf", true],
  ["Optimal designs of mollusk shells from bivalves to snails, Takuya Okabe and Jin Yoshimura, 2017", "https://www.nature.com/articles/srep42445", true]
]);

note("straight-lines-hyperboloid", [
  "Wren was thinking of optics. On 10 June 1669 he explained to the Royal Society how this property could guide a machine to grind hyperbolic lenses. Robert Hooke was asked to build it; it seems that he never did.",
  "Two straight lines of the surface pass through each of its points. A curved wall can thus be made of straight bars: Vladimir Shukhov did so in 1896 at Nizhny Novgorod, for a water tower 37 metres high. Frederik van Iterson and Gerard Kuypers patented the cooling tower of this shape in 1916. Gear wheels cut on it link two axes that never meet."
], [
  ["Generatio corporis cylindroidis hyperbolici, Christopher Wren, 1669 (in Latin)", "https://doi.org/10.1098/rstl.1669.0018", false],
  ["Generation of a hyperbolical cylindroid: Wren's drawing, 1669, Royal Society Picture Library", "https://pictures.royalsociety.org/image-rs-15117", true],
  ["Hyperboloid structure, Wikipedia", "https://en.wikipedia.org/wiki/Hyperboloid_structure", true]
]);

note("pluckers-conoid", [
  "The original surface is the one with n = 2. Robert Ball built the mechanics of solid bodies on it. Any small movement of a body is a screw: a turn about an axis, with a slide along it. Combine two screws in all proportions, and the axes of the results draw this surface. Arthur Cayley proposed for it the name of cylindroid, in 1871.",
  "Optics had met it first. In 1830 William Rowan Hamilton, in his theory of systems of rays, had found it as the place of the lines of shortest distance between a ray of light and its neighbours."
], [
  ["A Treatise on the Theory of Screws, Robert Ball, 1900", "https://archive.org/details/theoryscrews00ballrich", true],
  ["Plücker's conoid, Robert Ferréol, Mathcurve", "https://mathcurve.com/surfaces.gb/plucker/plucker.shtml", true]
]);

note("torus-knot", [
  "The numbers 2 and 3 give the trefoil, the simplest of all knots. No torus knot can be turned into its mirror image. In 1867 Lord Kelvin imagined that atoms were vortices knotted in the ether.",
  "Light can be knotted too. In 2010 Mark Dennis and his colleagues shaped a laser beam so that its dark lines, round which the phase turns, close into a trefoil. In 2013 Hridesh Kedia and others found solutions of Maxwell's equations whose field lines form all the torus knots, and keep them as time passes."
], [
  ["Isolated optical vortex knots, Mark Dennis and others, 2010", "https://doi.org/10.1038/nphys1504", false],
  ["Tying knots in light fields, Hridesh Kedia, Iwo Bialynicki-Birula, Daniel Peralta-Salas and William Irvine, 2013", "https://arxiv.org/abs/1302.0342", true]
]);

note("hopf-fibration", [
  "Each circle stands for one point of an ordinary sphere. The circles of one parallel cover a torus; the tori fit inside one another and fill the whole of space. One single circle becomes a straight line.",
  "It is the geometry of a qubit. The ordinary sphere is the Bloch sphere of its states, and the position along the circle is the overall phase, which no measurement can see. There is also a solution of Maxwell's equations whose field lines are these linked circles, and stay linked as the light travels."
], [
  ["Über die Abbildungen der dreidimensionalen Sphäre auf die Kugelfläche, Heinz Hopf, 1931 (in German)", "https://doi.org/10.1007/BF01457962", false],
  ["An Elementary Introduction to the Hopf Fibration, David Lyons, 2003", "https://arxiv.org/abs/2212.01642", true],
  ["Geometry of entangled states, Bloch spheres and Hopf fibrations, Rémy Mosseri and Rossen Dandoloff, 2001", "https://arxiv.org/abs/quant-ph/0108137", true]
]);

note("barth-sextic", [
  "In 1946 Francesco Severi had claimed that a surface of degree six could not have more than 52 such points. Barth's example proved him wrong. David Jaffe and Daniel Ruberman then showed that 66 is impossible; their proof uses binary codes, the same objects that correct errors in transmitted data.",
  "Of the 65 points, 15 lie at infinity and cannot be seen here. Among the other fifty, 20 are the corners of a regular dodecahedron, and 30 the middles of the edges of another."
], [
  ["A sextic surface cannot have 66 nodes, David Jaffe and Daniel Ruberman, 1995", "https://arxiv.org/abs/alg-geom/9502001", true],
  ["Barth Sextic, John Baez, 2016", "https://blogs.ams.org/visualinsight/2016/04/15/barth-sextic/", true]
]);

note("clebsch-cubic", [
  "At ten points of the surface, three of the lines meet. They are called Eckardt points, and this is the only smooth cubic that has exactly ten of them. Its 120 symmetries are the permutations of five objects, one for each term of its equation.",
  "Felix Klein explained it in 1873 by the icosahedron: the surface is built from six points of a plane, which are the six axes through opposite corners of the solid. The ten axes through its faces give the Eckardt points. Many old universities still keep a plaster model of it."
], [
  ["Ueber die Anwendung der quadratischen Substitution auf die Gleichungen 5ten Grades, Alfred Clebsch, 1871 (in German)", "https://doi.org/10.1007/BF01442599", false],
  ["Clebsch Surface, John Baez, 2016", "https://blogs.ams.org/visualinsight/2016/03/01/clebsch-surface/", true],
  ["27 Lines on a Cubic Surface, John Baez, 2016", "https://blogs.ams.org/visualinsight/2016/02/15/27-lines-on-a-cubic-surface/", true]
]);

note("schwarz-surfaces", [
  "Schwarz began with a frame made of four of the six edges of a tetrahedron, and the film of soap that closes it. Copies of this piece, joined edge to edge, continue without a crease and fill the whole of space.",
  "P stands for primitive and D for diamond. The two mazes of D are two diamond networks, interlaced as in cuprite, an oxide of copper. The true surfaces can be bent into each other without being stretched, and the gyroid is met on the way. The two equations shown are only approximations of them."
], [
  ["Periodic minimal surfaces of cubic symmetry, Eric Lord and Alan Mackay, 2003", "https://eprints.bbk.ac.uk/id/eprint/282/", true],
  ["Triply-periodic minimal surfaces, Alan Schoen", "https://schoengeometry.com/e-tpms.html", true]
]);

note("riemann-surface", [
  "Walk once round the centre, and the root does not come back to its first value: you are one floor higher or lower. After n turns you are home again. The sheets seem to cut one another only because the picture has three dimensions; in the four of the equation, they meet only at the centre.",
  "The idea comes from Riemann's thesis, examined at Göttingen on 16 December 1851. Gauss, in his report, praised its “gloriously fertile originality”. With it, the shape of a surface entered the study of functions."
], [
  ["Grundlagen für eine allgemeine Theorie der Functionen einer veränderlichen complexen Grösse, Bernhard Riemann, 1851 (in German)", "https://www.emis.de/classics/Riemann/Grund.pdf", true],
  ["Bernhard Riemann, biography, MacTutor", "https://mathshistory.st-andrews.ac.uk/Biographies/Riemann/", true]
]);

note("cardioid-of-revolution", [
  "A microphone gets this shape by adding two signals: the pressure, the same from all sides, and the difference of pressure between front and back, which changes sign. In equal parts they cancel behind the microphone. The slider changes their shares.",
  "The curve is also a caustic: the bright line in a round mirror lit from a point of its own rim, as the Bernoulli brothers found in 1692. Under the microscope, a mirror condenser of this shape made tiny particles shine on a dark ground: Richard Zsigmondy cites it, as the work of Siedentopf, in his Nobel lecture."
], [
  ["Cardioid, MacTutor", "https://mathshistory.st-andrews.ac.uk/Curves/Cardioid/", true],
  ["Properties of colloids, Nobel lecture, Richard Zsigmondy, 1926", "https://www.nobelprize.org/uploads/2017/03/zsigmondy-lecture.pdf", true]
]);

note("borromean-rings", [
  "Three true circles cannot be linked in this way, however they are tilted. Ellipses can, even when they are almost round. The motif is much older than the family: it is carved on Norse image stones of the seventh century.",
  "Physics has its own version. In 1970 Vitaly Efimov predicted that three particles can hold together when no two of them do. The effect was seen in 2006, in a very cold gas of caesium atoms. Chemists have made the rings themselves, with DNA in 1997 and with small molecules in 2004."
], [
  ["Evidence for Efimov quantum states in an ultracold gas of cesium atoms, Tobias Kraemer and others, 2006", "https://arxiv.org/abs/cond-mat/0512394", true],
  ["Borromean Circles Are Impossible, Bernt Lindström and Hans-Olov Zetterström, 1991", "https://doi.org/10.2307/2323803", false],
  ["Borromean rings, Wikipedia", "https://en.wikipedia.org/wiki/Borromean_rings", true]
]);

note("spherical-harmonics", [
  "For each degree ℓ there are 2ℓ + 1 of them: 1, 3, 5, 7. These are the numbers of the s, p, d and f orbitals of an atom, because the harmonics are the states of definite angular momentum. Kelvin and Tait gave them their name in 1867.",
  "The model EGM2008 describes the gravity of the Earth with all the harmonics up to degree 2159. The Planck satellite sorted the spots of the oldest light by degree in the same way. The curve obtained has clear peaks, and six numbers are enough to describe it."
], [
  ["Planck 2018 results. I. Overview and the cosmological legacy of Planck, Planck Collaboration, 2018", "https://arxiv.org/abs/1807.06205", true],
  ["Spherical harmonics, Wikipedia", "https://en.wikipedia.org/wiki/Spherical_harmonics", true]
]);

// Curves

note("maurer-rose", [
  "The rose itself has n petals when n is odd, and 2n when n is even. Guido Grandi named these curves in the 1720s, after the flower.",
  "The walk always has 360 steps and ends where it began. When d has no divisor in common with 360, it stops once at each of the 360 angles. Otherwise it closes sooner, and goes over the same lines again: that is why one degree more or less can change the whole drawing. With d = 72, only five stops are left."
], [
  ["A Rose is a Rose…, Peter Maurer, 1987", "https://doi.org/10.1080/00029890.1987.12000695", false],
  ["Maurer Rose, Eric Weisstein, MathWorld", "https://mathworld.wolfram.com/MaurerRose.html", true],
  ["Rhodonea curves, MacTutor", "https://mathshistory.st-andrews.ac.uk/Curves/Rhodonea/", true]
]);

note("harmonograph", [
  "The name comes from harmony. Pendulums whose rates are as 1 to 2 draw the octave, 2 to 3 the fifth, 4 to 5 the major third, 5 to 6 the minor third. The simpler the ratio, the simpler the figure.",
  "Samuel Tisley built such machines in the 1870s, and the fashion was at its height in the 1890s. Books then explained how to make one at home, with wood, lead and a glass pen. In the pendulum of Blackburn, two swings of different lengths share one weight, and a thread of falling sand draws the curve."
], [
  ["Things To Make, chapter XXXI: home-made harmonographs, Archibald Williams", "https://www.gutenberg.org/ebooks/14664", true],
  ["Harmonograph, Wikipedia", "https://en.wikipedia.org/wiki/Harmonograph", true]
]);

note("lissajous-curves", [
  "Lissajous wanted to see sound. A beam of light struck a mirror on one tuning fork, then a mirror on a second one, set at right angles, and drew the curve on a screen. If the figure keeps still, the two forks are exactly in tune. If it turns slowly, each cycle is one beat between the two notes.",
  "He showed it in 1857 at the Royal Institution in London, with an electric lamp. Hermann von Helmholtz used his vibrating microscope to study strings. Australian television, the ABC, has had such a curve as its emblem since 1965, with the ratio 3 to 1."
], [
  ["Jules Antoine Lissajous, biography, MacTutor", "https://mathshistory.st-andrews.ac.uk/Biographies/Lissajous/", true],
  ["Lissajous, Jules Antoine, Dictionary of Scientific Biography", "https://mathshistory.st-andrews.ac.uk/DSB/Lissajous.pdf", true]
]);

note("times-table", [
  "The curve that appears is the edge touched by all the lines, their envelope. Multiplying by m gives m − 1 points turned inwards: one for the heart, two for the next one, the nephroid.",
  "The same curves shine at the bottom of a cup. Light from a point of the rim, reflected once by the wall, touches a cardioid. Light that comes from far away touches a nephroid, as Christiaan Huygens showed in 1678. Simon Plouffe compared the two drawings, the one of the numbers and the one of the coffee, in the 1970s."
], [
  ["The reflection of light rays in a cup of coffee, Simon Plouffe", "https://plouffe.fr/articles/The%20reflection%20of%20light%20in%20a%20cup%20of%20coffee.pdf", true],
  ["Nephroid, MacTutor", "https://mathshistory.st-andrews.ac.uk/Curves/Nephroid/", true]
]);

note("rolling-circles", [
  "When the small wheel is exactly half as large as the ring, a pen on its rim goes to and fro on a straight line. The Persian astronomer Nasir al-Din al-Tusi described it in 1247, and Copernicus used the same device.",
  "The number of petals is R divided by the greatest common divisor of R and r. Long before the toy, in the 1840s, Peter Desvignes built a machine in Vienna that drew such curves for banknotes: with so many possible settings, a forger could hardly find the right ones. Newton and Leibniz had studied the curves before him."
], [
  ["Hypotrochoid, MacTutor", "https://mathshistory.st-andrews.ac.uk/Curves/Hypotrochoid/", true],
  ["Tusi couple, Wikipedia", "https://en.wikipedia.org/wiki/Tusi_couple", true]
]);

note("phyllotaxis", [
  "Count the spirals to the left, then to the right: often 34 and 55, two neighbours in the sequence of Fibonacci. For the centenary of Alan Turing, in 2012, the public grew sunflowers and sent in the pictures. Out of 768 counts, 74 per cent gave a Fibonacci number: a strong habit, not a law.",
  "No plant is needed. In 1992 Stéphane Douady and Yves Couder obtained the same order in a physics experiment and on a computer. Elements that appear one after another avoid any regular period, and this leads them to the golden mean."
], [
  ["A better way to construct the sunflower head, Helmut Vogel, 1979", "https://doi.org/10.1016/0025-5564(79)90080-4", false],
  ["Novel Fibonacci and non-Fibonacci structure in the sunflower, Jonathan Swinton, Erinma Ochu and others, 2016", "https://doi.org/10.1098/rsos.160091", true],
  ["Citizen scientists count sunflower spirals, Plus Magazine", "https://plus.maths.org/sunflowers", true]
]);

note("hilbert-curve", [
  "Hilbert's article fills only two pages. After n steps in a square of side 1, the line is 2ⁿ − 2⁻ⁿ long. The limit is continuous, but it has no direction at any of its points.",
  "Two places close to each other along the line are also close in the square. Computers use this to put the points of a map in a single row. The S2 library, born at Google, numbers the whole Earth along six Hilbert curves, one for each face of a cube, down to cells about one centimetre wide."
], [
  ["Ueber die stetige Abbildung einer Line auf ein Flächenstück, David Hilbert, 1891 (in German)", "https://zenodo.org/records/2476080", true],
  ["S2 cell hierarchy, S2 Geometry", "https://s2geometry.io/devguide/s2cell_hierarchy", true]
]);

note("peano-gosper", [
  "The name is a spoonerism of snowflake. Benoît Mandelbrot called it the Peano–Gosper curve in 1977.",
  "Seven copies of the island, each √7 times smaller and turned by about 19.1°, make up the same island again: six of them surround the seventh. Seen in another way, the line visits once each cell of a mesh of hexagons. The coast is a fractal, of dimension 2 ln 3 / ln 7, about 1.129, while the curve inside it has dimension 2, since it fills the surface."
], [
  ["In which “monster” curves force redefinition of the word “curve”, Martin Gardner, 1976", "https://www.scientificamerican.com/article/mathematical-games-1976-12/", false],
  ["Flowsnake, Larry Riddle, Agnes Scott College", "https://larryriddle.agnesscott.org/ifs/ksnow/flowsnake.htm", true],
  ["Peano-Gosper Curve, Eric Weisstein, MathWorld", "https://mathworld.wolfram.com/Peano-GosperCurve.html", true]
]);

note("clothoid", [
  "In 1694 James Bernoulli asked which curved blade a weight at its end would pull out straight. Euler solved the problem. Fresnel met the same integrals in 1818, in the diffraction of light, without knowing it. Cornu then drew the curve: the intensity is the square of the distance between two of its points.",
  "Ernesto Cesàro named it the clothoid, about 1886, after Clotho, the Fate who spins the thread of life. Today it guides light on silicon chips: bends drawn on it turn a wave by 90° with a radius below 10 µm and a loss below 0.02 dB."
], [
  ["The Euler spiral: a mathematical history, Raph Levien, 2008", "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-111.pdf", true],
  ["Méthode nouvelle pour la discussion des problèmes de diffraction, Alfred Cornu, 1874 (in French)", "https://hal.science/jpa-00237010", true],
  ["New silicon photonics integration platform enabled by novel micron-scale bends, Matteo Cherchi and others, 2013", "https://arxiv.org/abs/1301.2197", true]
]);

// Tilings and numbers

note("penrose-tiling", [
  "The first set of tiles that can only cover the plane without repeating, found by Robert Berger in the 1960s, had 20,426 of them. Penrose came down to six, then to two. In 2023 one was enough, if it may be turned over: the hat, by David Smith, Joseph Myers, Craig Kaplan and Chaim Goodman-Strauss.",
  "The whole never repeats, and yet any patch you choose comes back infinitely often. Penrose patented his tiles. In 1997 he sued a maker of quilted toilet paper whose pattern looked like his; the case seems to have been settled out of court."
], [
  ["Set of tiles for covering a surface, US patent 4133152, Roger Penrose, 1979", "https://patents.google.com/patent/US4133152A/en", true],
  ["An aperiodic monotile, David Smith, Joseph Myers, Craig Kaplan and Chaim Goodman-Strauss, 2023", "https://arxiv.org/abs/2303.10798", true]
]);

note("hyperbolic-tiling", [
  "Nikolai Lobachevsky published this geometry in 1829. Beltrami gave it models in 1868. In this one the angles are true and the lengths are not: a straight line becomes an arc of a circle that meets the edge at right angles.",
  "Escher found his way with a figure in an article by the geometer Donald Coxeter, whose “hocus-pocus text”, he wrote, was of no use to him. Coxeter later worked out the angles of one of the prints, Circle Limit III, and found it right to the millimetre. The angels and devils are Circle Limit IV, of July 1960."
], [
  ["Circle Limit IV (Heaven and Hell), Escher in The Palace, The Hague", "https://escherinhetpaleis.nl/en/about-escher/escher-today/circle-limit-iv-heaven-and-hell", true],
  ["Hyperbolic Geometry, James Cannon, William Floyd, Richard Kenyon and Walter Parry, 1997", "https://library.slmath.org/books/Book31/files/cannon.pdf", true]
]);

note("quasicrystal", [
  "On 8 April 1982 Shechtman saw, in an alloy of aluminium and manganese, a diffraction pattern that came back at every tenth of a turn. No periodic crystal can do that. He was asked to leave his research group, and his article came out only in 1984. The Nobel Prize followed in 2011. Natural quasicrystals have since been found in minerals from a Russian river.",
  "Light can build them too. In 2019 four standing waves of laser light, 45° apart, made an eightfold quasicrystal in which cold atoms move."
], [
  ["Metallic Phase with Long-Range Orientational Order and No Translational Symmetry, Dan Shechtman and others, 1984", "https://doi.org/10.1103/PhysRevLett.53.1951", true],
  ["The Nobel Prize in Chemistry 2011, press release", "https://www.nobelprize.org/prizes/chemistry/2011/press-release/", true],
  ["Matter-wave diffraction from a quasicrystalline optical lattice, Konrad Viebahn and others, 2019", "https://arxiv.org/abs/1807.00823", true]
]);

note("impossible-triangle", [
  "The Penroses, father and son, found it again without knowing Reutersvärd's drawing. Escher used it three times in his Waterfall of 1961, where the water flows away from the foot of the fall and arrives at its top.",
  "Roger Penrose later gave a measure of the impossibility. Each corner says which bar is nearer to the eye; go round the three corners, and the answers do not agree. Mathematicians call this cohomology. A real object can still look like the triangle when it is seen from the right place, as a sculpture of 1999 does in Perth, Australia."
], [
  ["Impossible objects: a special type of visual illusion, Lionel and Roger Penrose, 1958", "https://doi.org/10.1111/j.2044-8295.1958.tb00634.x", false],
  ["The topology of impossible spaces, Tony Phillips, 2014", "https://www.math.stonybrook.edu/~tony/whatsnew/oct14/impossible3.html", true],
  ["Penrose triangle, Wikipedia", "https://en.wikipedia.org/wiki/Penrose_triangle", true]
]);

note("truchet-tiles", [
  "Father Truchet was an expert in canals. On a journey for the canal of Orléans, he saw ceramic tiles meant for the floor of a chapel: squares cut by a diagonal into two colours. He set out to count and draw what they could make, in four positions each. He is also held to be the inventor of the typographic point, the unit in which letters are still measured.",
  "The two arcs came almost three centuries later. Their paths are closed or run to the edge, and two colours are always enough to paint the regions between them."
], [
  ["Father Truchet, the typographic point, the Romain du roi, and tilings, Jacques André and Denis Girou, 1999", "https://tug.org/TUGboat/tb20-1/tb62andr.pdf", true],
  ["Multi-Scale Truchet Patterns, Christopher Carlson, 2018", "https://archive.bridgesmathart.org/2018/bridges2018-39.pdf", true],
  ["The Tiling Patterns of Sebastien Truchet and the Topology of Structural Hierarchy, Cyril Stanley Smith and Pauline Boucher, 1987", "https://doi.org/10.2307/1578535", false]
]);

note("voronoi-cells", [
  "The same division has many names: Dirichlet in 1850, Thiessen in 1911 for rainfall, Wigner and Seitz for crystals. Taken in the space of waves, it gives the first Brillouin zone. In 1854 John Snow used a map of this kind in London: most of the people killed by cholera lived nearer to the pump of Broad Street than to any other.",
  "To even out the cells, move each seed to the centre of gravity of its own, and start again. Lloyd found this at Bell Labs, for sound turned into numbers. His text went round for twenty-five years before it was published, in 1982."
], [
  ["Nouvelles applications des paramètres continus à la théorie des formes quadratiques, Georgy Voronoi, 1908 (in French)", "https://eudml.org/doc/149276", true],
  ["Least squares quantization in PCM, Stuart Lloyd, 1982", "https://hal.science/hal-04614938", true]
]);

note("gaussian-primes", [
  "An ordinary prime that leaves 3 when divided by 4, such as 7 or 11, stays prime here. All the others split: 5 = (2 + i)(2 − i). Gauss brought these numbers in to study remainders of fourth powers.",
  "Can one walk to infinity on the primes with steps of limited length? Basil Gordon asked the question in 1962. Nobuyuki Tsuchimura computed in 2004 that an empty moat of width 6 surrounds the origin. A proof published by OpenAI in September 2026, and checked step by step by computer, answers for every length: no such walk exists."
], [
  ["Bounded-Step Walks on Gaussian Primes, OpenAI, 2026", "https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/Bounded-Step-Walks-on-Gaussian-Primes-September-26-2026/paper.pdf", true],
  ["Computational Results for Gaussian Moat Problem, Nobuyuki Tsuchimura, 2004", "https://www.keisu.t.u-tokyo.ac.jp/data/2004/METR04-13.pdf", true],
  ["Gaussian Moat Problem, Eric Weisstein, MathWorld", "https://mathworld.wolfram.com/GaussianMoatProblem.html", true]
]);

note("sum-of-roots", [
  "Every root lies between the circles of radius 1/2 and 2. Thierry Bousch proved that the ring between 2^(−1/4) and 2^(1/4), about 0.84 to 1.19, fills up in the end: the holes seen near the circle of radius 1 close as the degree grows.",
  "Close to a point q, the edge looks like a dragon, the fractal made by repeating the two maps 1 + qz and 1 − qz. Why it does so is understood only in part. Sam Derbyshire drew the roots up to degree 24, about 400 million of them; his computer worked for four days."
], [
  ["The Beauty of Roots, John Baez, Dan Christensen and Sam Derbyshire, 2023", "https://arxiv.org/abs/2310.00326", true],
  ["The Beauty of Roots, with the pictures, John Baez", "https://math.ucr.edu/home/baez/roots/", true]
]);
