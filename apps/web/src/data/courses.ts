export type CourseCategory = "languages" | "web" | "mobile" | "data" | "tools" | "design" | "security" | "core";

export interface Course {
  name: string;
  symbol: string;
  color: string;
  category: CourseCategory;
  /** Real brand/project logo under /public/assets/logos (145 courses). */
  logo?: string;
  /** True when the logo is dark and needs a light plate on the dark card. */
  lightPlate?: boolean;
  /** Generic subject icon key (75 subjects have no single official logo). */
  icon?: string;
}

export const courseCategories: { id: CourseCategory | "all"; en: string; bn: string }[] = [
  { id: "all", en: "All", bn: "সব" },
  { id: "languages", en: "Languages", bn: "ভাষা" },
  { id: "web", en: "Web", bn: "ওয়েব" },
  { id: "mobile", en: "Mobile", bn: "মোবাইল" },
  { id: "data", en: "Data & AI", bn: "ডেটা ও AI" },
  { id: "tools", en: "Tools", bn: "টুলস" },
  { id: "design", en: "Design & More", bn: "ডিজাইন ও আরও" },
  { id: "security", en: "Cyber Security", bn: "সাইবার সিকিউরিটি" },
  { id: "core", en: "Computer Science", bn: "কম্পিউটার সায়েন্স" },
];

/**
 * WHYTRL course catalogue — 220 subjects migrated from the original website.
 * Logo files live in public/assets/logos/. All product names and logos
 * belong to their respective owners; listing a course does not imply
 * endorsement or partnership.
 */
export const courses: Course[] = [
  {
    "name": "HTML5",
    "symbol": "</>",
    "color": "#f06529",
    "category": "languages",
    "logo": "/assets/logos/html5.png",
    "lightPlate": false
  },
  {
    "name": "CSS3",
    "symbol": "{ }",
    "color": "#38a8e8",
    "category": "languages",
    "logo": "/assets/logos/css3.png",
    "lightPlate": false
  },
  {
    "name": "JavaScript",
    "symbol": "JS",
    "color": "#f7df1e",
    "category": "languages",
    "logo": "/assets/logos/javascript.png",
    "lightPlate": false
  },
  {
    "name": "TypeScript",
    "symbol": "TS",
    "color": "#4a9eda",
    "category": "languages",
    "logo": "/assets/logos/typescript.png",
    "lightPlate": false
  },
  {
    "name": "Python",
    "symbol": "Py",
    "color": "#ffd343",
    "category": "languages",
    "logo": "/assets/logos/python.png",
    "lightPlate": false
  },
  {
    "name": "Java",
    "symbol": "Ja",
    "color": "#f89820",
    "category": "languages",
    "logo": "/assets/logos/java.png",
    "lightPlate": false
  },
  {
    "name": "C",
    "symbol": "C",
    "color": "#a8b9cc",
    "category": "languages",
    "logo": "/assets/logos/c.png",
    "lightPlate": false
  },
  {
    "name": "C++",
    "symbol": "C++",
    "color": "#659ad2",
    "category": "languages",
    "logo": "/assets/logos/cplusplus.png",
    "lightPlate": false
  },
  {
    "name": "C#",
    "symbol": "C#",
    "color": "#b07cc6",
    "category": "languages",
    "logo": "/assets/logos/csharp.png",
    "lightPlate": false
  },
  {
    "name": "PHP",
    "symbol": "php",
    "color": "#9aa0d0",
    "category": "languages",
    "logo": "/assets/logos/php.png",
    "lightPlate": false
  },
  {
    "name": "Go",
    "symbol": "Go",
    "color": "#00add8",
    "category": "languages",
    "logo": "/assets/logos/go.png",
    "lightPlate": false
  },
  {
    "name": "Rust",
    "symbol": "Rs",
    "color": "#f74c00",
    "category": "languages",
    "logo": "/assets/logos/rust.png",
    "lightPlate": true
  },
  {
    "name": "Swift",
    "symbol": "Sw",
    "color": "#f05138",
    "category": "languages",
    "logo": "/assets/logos/swift.png",
    "lightPlate": false
  },
  {
    "name": "Kotlin",
    "symbol": "Kt",
    "color": "#a07fff",
    "category": "languages",
    "logo": "/assets/logos/kotlin.png",
    "lightPlate": false
  },
  {
    "name": "Dart",
    "symbol": "Da",
    "color": "#40c4ff",
    "category": "languages",
    "logo": "/assets/logos/dart.png",
    "lightPlate": false
  },
  {
    "name": "Ruby",
    "symbol": "Rb",
    "color": "#ff6b5e",
    "category": "languages",
    "logo": "/assets/logos/ruby.png",
    "lightPlate": false
  },
  {
    "name": "Scala",
    "symbol": "Sc",
    "color": "#ff5a4e",
    "category": "languages",
    "logo": "/assets/logos/scala.png",
    "lightPlate": false
  },
  {
    "name": "Perl",
    "symbol": "Pl",
    "color": "#7a86c8",
    "category": "languages",
    "logo": "/assets/logos/perl.png",
    "lightPlate": true
  },
  {
    "name": "R",
    "symbol": "R",
    "color": "#5b9bd5",
    "category": "languages",
    "logo": "/assets/logos/r.png",
    "lightPlate": false
  },
  {
    "name": "MATLAB",
    "symbol": "M",
    "color": "#e16737",
    "category": "languages",
    "logo": "/assets/logos/matlab.png",
    "lightPlate": false
  },
  {
    "name": "SQL",
    "symbol": "SQL",
    "color": "#f29111",
    "category": "languages",
    "icon": "database"
  },
  {
    "name": "Bash/Shell",
    "symbol": ">_",
    "color": "#7ee787",
    "category": "languages",
    "logo": "/assets/logos/bash.png",
    "lightPlate": true
  },
  {
    "name": "PowerShell",
    "symbol": "PS",
    "color": "#5391fe",
    "category": "languages",
    "logo": "/assets/logos/powershell.png",
    "lightPlate": true
  },
  {
    "name": "Objective-C",
    "symbol": "OC",
    "color": "#438eff",
    "category": "languages",
    "logo": "/assets/logos/objective-c.png",
    "lightPlate": true
  },
  {
    "name": "Assembly",
    "symbol": "ASM",
    "color": "#c9a227",
    "category": "languages",
    "icon": "cpu"
  },
  {
    "name": "Visual Basic",
    "symbol": "VB",
    "color": "#b07cc6",
    "category": "languages",
    "logo": "/assets/logos/visual-basic.png",
    "lightPlate": false
  },
  {
    "name": "VBA",
    "symbol": "VBA",
    "color": "#4caf7d",
    "category": "languages",
    "icon": "macro"
  },
  {
    "name": "Lua",
    "symbol": "Lua",
    "color": "#8a8fd0",
    "category": "languages",
    "logo": "/assets/logos/lua.png",
    "lightPlate": true
  },
  {
    "name": "Haskell",
    "symbol": "Hs",
    "color": "#9a86c8",
    "category": "languages",
    "logo": "/assets/logos/haskell.png",
    "lightPlate": true
  },
  {
    "name": "Erlang",
    "symbol": "Er",
    "color": "#e34a6f",
    "category": "languages",
    "logo": "/assets/logos/erlang.png",
    "lightPlate": false
  },
  {
    "name": "Elixir",
    "symbol": "Ex",
    "color": "#a678b8",
    "category": "languages",
    "logo": "/assets/logos/elixir.png",
    "lightPlate": false
  },
  {
    "name": "Clojure",
    "symbol": "Clj",
    "color": "#5881d8",
    "category": "languages",
    "logo": "/assets/logos/clojure.png",
    "lightPlate": false
  },
  {
    "name": "F#",
    "symbol": "F#",
    "color": "#378bba",
    "category": "languages",
    "logo": "/assets/logos/fsharp.png",
    "lightPlate": false
  },
  {
    "name": "Groovy",
    "symbol": "Gv",
    "color": "#4298b8",
    "category": "languages",
    "logo": "/assets/logos/groovy.png",
    "lightPlate": true
  },
  {
    "name": "Julia",
    "symbol": "Jl",
    "color": "#b07cc6",
    "category": "languages",
    "logo": "/assets/logos/julia.png",
    "lightPlate": false
  },
  {
    "name": "Solidity",
    "symbol": "Sol",
    "color": "#b8b8d0",
    "category": "languages",
    "logo": "/assets/logos/solidity.png",
    "lightPlate": true
  },
  {
    "name": "Zig",
    "symbol": "Zig",
    "color": "#f7a41d",
    "category": "languages",
    "logo": "/assets/logos/zig.png",
    "lightPlate": false
  },
  {
    "name": "Nim",
    "symbol": "Nim",
    "color": "#ffe953",
    "category": "languages",
    "logo": "/assets/logos/nim.png",
    "lightPlate": false
  },
  {
    "name": "Crystal",
    "symbol": "Cr",
    "color": "#a79bc0",
    "category": "languages",
    "logo": "/assets/logos/crystal.png",
    "lightPlate": true
  },
  {
    "name": "D",
    "symbol": "D",
    "color": "#e05a4e",
    "category": "languages",
    "logo": "/assets/logos/d.png",
    "lightPlate": false
  },
  {
    "name": "Fortran",
    "symbol": "Ft",
    "color": "#a678c8",
    "category": "languages",
    "logo": "/assets/logos/fortran.png",
    "lightPlate": false
  },
  {
    "name": "COBOL",
    "symbol": "Cb",
    "color": "#4a9eda",
    "category": "languages",
    "logo": "/assets/logos/cobol.png",
    "lightPlate": true
  },
  {
    "name": "Pascal",
    "symbol": "Pa",
    "color": "#f0c040",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Delphi",
    "symbol": "De",
    "color": "#ff5a6e",
    "category": "languages",
    "logo": "/assets/logos/delphi.png",
    "lightPlate": false
  },
  {
    "name": "Ada",
    "symbol": "Ada",
    "color": "#3ddc97",
    "category": "languages",
    "logo": "/assets/logos/ada.png",
    "lightPlate": true
  },
  {
    "name": "Lisp",
    "symbol": "( )",
    "color": "#3fb68b",
    "category": "languages",
    "icon": "parens"
  },
  {
    "name": "Scheme",
    "symbol": "λ",
    "color": "#ff6b5e",
    "category": "languages",
    "icon": "lambda"
  },
  {
    "name": "Prolog",
    "symbol": "Pr",
    "color": "#c86a8a",
    "category": "languages",
    "logo": "/assets/logos/prolog.png",
    "lightPlate": false
  },
  {
    "name": "OCaml",
    "symbol": "ML",
    "color": "#ee6a1a",
    "category": "languages",
    "logo": "/assets/logos/ocaml.png",
    "lightPlate": false
  },
  {
    "name": "Apex",
    "symbol": "Ap",
    "color": "#1798c1",
    "category": "languages",
    "logo": "/assets/logos/apex.png",
    "lightPlate": false
  },
  {
    "name": "ABAP",
    "symbol": "AB",
    "color": "#2ea3f2",
    "category": "languages",
    "icon": "terminal"
  },
  {
    "name": "SAS",
    "symbol": "SAS",
    "color": "#4a9eda",
    "category": "languages",
    "logo": "/assets/logos/sas.png",
    "lightPlate": true
  },
  {
    "name": "Scratch",
    "symbol": "Scr",
    "color": "#ffab19",
    "category": "languages",
    "logo": "/assets/logos/scratch.png",
    "lightPlate": false
  },
  {
    "name": "GraphQL",
    "symbol": "GQL",
    "color": "#ff4fc3",
    "category": "languages",
    "logo": "/assets/logos/graphql.png",
    "lightPlate": false
  },
  {
    "name": "WebAssembly",
    "symbol": "WA",
    "color": "#8a7fff",
    "category": "languages",
    "logo": "/assets/logos/webassembly.png",
    "lightPlate": false
  },
  {
    "name": "VHDL",
    "symbol": "VH",
    "color": "#5b8def",
    "category": "languages",
    "icon": "circuit"
  },
  {
    "name": "Verilog",
    "symbol": "Ve",
    "color": "#7ac74f",
    "category": "languages",
    "logo": "/assets/logos/verilog.png",
    "lightPlate": false
  },
  {
    "name": "CUDA",
    "symbol": "Cu",
    "color": "#9acd32",
    "category": "languages",
    "logo": "/assets/logos/cuda.png",
    "lightPlate": false
  },
  {
    "name": "Tcl",
    "symbol": "Tcl",
    "color": "#e04e39",
    "category": "languages",
    "logo": "/assets/logos/tcl.png",
    "lightPlate": false
  },
  {
    "name": "Awk",
    "symbol": "Awk",
    "color": "#d0d7de",
    "category": "languages",
    "logo": "/assets/logos/awk.png",
    "lightPlate": true
  },
  {
    "name": "Regular Expressions",
    "symbol": ".*",
    "color": "#ffcc66",
    "category": "languages",
    "icon": "regex"
  },
  {
    "name": "Move",
    "symbol": "MV",
    "color": "#5a6b7a",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Vyper",
    "symbol": "VY",
    "color": "#3776AB",
    "category": "languages",
    "logo": "/assets/logos/vyper.png",
    "lightPlate": false
  },
  {
    "name": "Cairo",
    "symbol": "CA",
    "color": "#FF4F00",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Noir",
    "symbol": "NO",
    "color": "#8a8a8a",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Gleam",
    "symbol": "GL",
    "color": "#FFAFF3",
    "category": "languages",
    "logo": "/assets/logos/gleam.png",
    "lightPlate": false
  },
  {
    "name": "Odin",
    "symbol": "OD",
    "color": "#3882D2",
    "category": "languages",
    "logo": "/assets/logos/odin.png",
    "lightPlate": false
  },
  {
    "name": "V",
    "symbol": "V",
    "color": "#5D87BF",
    "category": "languages",
    "logo": "/assets/logos/vlang.png",
    "lightPlate": false
  },
  {
    "name": "Carbon",
    "symbol": "CB",
    "color": "#6b6b6b",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Mojo",
    "symbol": "MJ",
    "color": "#AF2528",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Elm",
    "symbol": "ELM",
    "color": "#1293D8",
    "category": "languages",
    "logo": "/assets/logos/elm.png",
    "lightPlate": false
  },
  {
    "name": "ReScript",
    "symbol": "RS",
    "color": "#E6484F",
    "category": "languages",
    "logo": "/assets/logos/rescript.png",
    "lightPlate": false
  },
  {
    "name": "PureScript",
    "symbol": "PS",
    "color": "#8a8fa3",
    "category": "languages",
    "logo": "/assets/logos/purescript.png",
    "lightPlate": false
  },
  {
    "name": "ClojureScript",
    "symbol": "CLS",
    "color": "#5881D8",
    "category": "languages",
    "logo": "/assets/logos/clojurescript.png",
    "lightPlate": false
  },
  {
    "name": "Racket",
    "symbol": "RK",
    "color": "#9F1D20",
    "category": "languages",
    "logo": "/assets/logos/racket.png",
    "lightPlate": false
  },
  {
    "name": "Common Lisp",
    "symbol": "CL",
    "color": "#8a8a8a",
    "category": "languages",
    "logo": "/assets/logos/commonlisp.png",
    "lightPlate": false
  },
  {
    "name": "Standard ML",
    "symbol": "SML",
    "color": "#B22222",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Idris",
    "symbol": "ID",
    "color": "#B30000",
    "category": "languages",
    "logo": "/assets/logos/idris.png",
    "lightPlate": false
  },
  {
    "name": "Agda",
    "symbol": "AG",
    "color": "#2E6DA4",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Lean",
    "symbol": "LN",
    "color": "#3D6AC9",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Rocq",
    "symbol": "RQ",
    "color": "#FF540A",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Forth",
    "symbol": "4TH",
    "color": "#5a5aa8",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "APL",
    "symbol": "APL",
    "color": "#FF7F00",
    "category": "languages",
    "logo": "/assets/logos/apl.png",
    "lightPlate": false
  },
  {
    "name": "J",
    "symbol": "J",
    "color": "#5a5aa8",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Chapel",
    "symbol": "CH",
    "color": "#5a5aa8",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Haxe",
    "symbol": "HX",
    "color": "#EA8220",
    "category": "languages",
    "logo": "/assets/logos/haxe.png",
    "lightPlate": false
  },
  {
    "name": "Pony",
    "symbol": "PO",
    "color": "#FFC369",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "BQN",
    "symbol": "BQN",
    "color": "#2B8C6F",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Koka",
    "symbol": "KK",
    "color": "#128270",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Roc",
    "symbol": "ROC",
    "color": "#7D59DD",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Unison",
    "symbol": "UN",
    "color": "#8a8fa3",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Grain",
    "symbol": "GR",
    "color": "#FF8200",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Janet",
    "symbol": "JT",
    "color": "#09A5B8",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Fennel",
    "symbol": "FN",
    "color": "#4CAF50",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "Smalltalk",
    "symbol": "ST",
    "color": "#1277B4",
    "category": "languages",
    "icon": "code"
  },
  {
    "name": "React",
    "symbol": "Re",
    "color": "#61dafb",
    "category": "web",
    "logo": "/assets/logos/react.png",
    "lightPlate": false
  },
  {
    "name": "Next.js",
    "symbol": "N",
    "color": "#ffffff",
    "category": "web",
    "logo": "/assets/logos/nextjs.png",
    "lightPlate": true
  },
  {
    "name": "Angular",
    "symbol": "A",
    "color": "#ff4d6d",
    "category": "web",
    "logo": "/assets/logos/angular.png",
    "lightPlate": false
  },
  {
    "name": "Vue.js",
    "symbol": "V",
    "color": "#42b883",
    "category": "web",
    "logo": "/assets/logos/vuejs.png",
    "lightPlate": false
  },
  {
    "name": "Nuxt",
    "symbol": "Nx",
    "color": "#00dc82",
    "category": "web",
    "logo": "/assets/logos/nuxt.png",
    "lightPlate": false
  },
  {
    "name": "Svelte",
    "symbol": "Sv",
    "color": "#ff6a3d",
    "category": "web",
    "logo": "/assets/logos/svelte.png",
    "lightPlate": false
  },
  {
    "name": "Node.js",
    "symbol": "Nd",
    "color": "#83cd29",
    "category": "web",
    "logo": "/assets/logos/nodejs.png",
    "lightPlate": false
  },
  {
    "name": "Express.js",
    "symbol": "Ex",
    "color": "#d0d7de",
    "category": "web",
    "logo": "/assets/logos/expressjs.png",
    "lightPlate": true
  },
  {
    "name": "Django",
    "symbol": "Dj",
    "color": "#44b78b",
    "category": "web",
    "logo": "/assets/logos/django.png",
    "lightPlate": true
  },
  {
    "name": "Flask",
    "symbol": "Fl",
    "color": "#d0d7de",
    "category": "web",
    "logo": "/assets/logos/flask.png",
    "lightPlate": true
  },
  {
    "name": "FastAPI",
    "symbol": "FA",
    "color": "#2dd4bf",
    "category": "web",
    "logo": "/assets/logos/fastapi.png",
    "lightPlate": false
  },
  {
    "name": "Laravel",
    "symbol": "La",
    "color": "#ff6b5e",
    "category": "web",
    "logo": "/assets/logos/laravel.png",
    "lightPlate": false
  },
  {
    "name": "Spring Boot",
    "symbol": "Sp",
    "color": "#6db33f",
    "category": "web",
    "logo": "/assets/logos/spring-boot.png",
    "lightPlate": false
  },
  {
    "name": "ASP.NET Core",
    "symbol": "ASP",
    "color": "#8a6fff",
    "category": "web",
    "logo": "/assets/logos/aspnet-core.png",
    "lightPlate": false
  },
  {
    "name": "Ruby on Rails",
    "symbol": "RoR",
    "color": "#ff4d4d",
    "category": "web",
    "logo": "/assets/logos/ruby-on-rails.png",
    "lightPlate": false
  },
  {
    "name": "WordPress",
    "symbol": "W",
    "color": "#4aa3c7",
    "category": "web",
    "logo": "/assets/logos/wordpress.png",
    "lightPlate": true
  },
  {
    "name": "Shopify",
    "symbol": "Sh",
    "color": "#95bf47",
    "category": "web",
    "logo": "/assets/logos/shopify.png",
    "lightPlate": false
  },
  {
    "name": "Tailwind CSS",
    "symbol": "TW",
    "color": "#38bdf8",
    "category": "web",
    "logo": "/assets/logos/tailwind-css.png",
    "lightPlate": false
  },
  {
    "name": "Bootstrap",
    "symbol": "B",
    "color": "#a07fd0",
    "category": "web",
    "logo": "/assets/logos/bootstrap.png",
    "lightPlate": false
  },
  {
    "name": "jQuery",
    "symbol": "jQ",
    "color": "#4a9eda",
    "category": "web",
    "logo": "/assets/logos/jquery.png",
    "lightPlate": true
  },
  {
    "name": "Redux",
    "symbol": "Rx",
    "color": "#a07fd0",
    "category": "web",
    "logo": "/assets/logos/redux.png",
    "lightPlate": false
  },
  {
    "name": "REST API",
    "symbol": "API",
    "color": "#2ea3f2",
    "category": "web",
    "icon": "api"
  },
  {
    "name": "Progressive Web Apps",
    "symbol": "PWA",
    "color": "#9a6fff",
    "category": "web",
    "logo": "/assets/logos/pwa.png",
    "lightPlate": true
  },
  {
    "name": "Flutter",
    "symbol": "Fl",
    "color": "#47c5fb",
    "category": "mobile",
    "logo": "/assets/logos/flutter.png",
    "lightPlate": false
  },
  {
    "name": "React Native",
    "symbol": "RN",
    "color": "#61dafb",
    "category": "mobile",
    "icon": "phone-atom"
  },
  {
    "name": "Android Development",
    "symbol": "AD",
    "color": "#3ddc84",
    "category": "mobile",
    "logo": "/assets/logos/android.png",
    "lightPlate": false
  },
  {
    "name": "iOS Development",
    "symbol": "iOS",
    "color": "#d0d7de",
    "category": "mobile",
    "logo": "/assets/logos/ios.png",
    "lightPlate": true
  },
  {
    "name": "Kotlin Multiplatform",
    "symbol": "KMP",
    "color": "#a07fff",
    "category": "mobile",
    "icon": "devices"
  },
  {
    "name": "SwiftUI",
    "symbol": "SUI",
    "color": "#f05138",
    "category": "mobile",
    "icon": "layout"
  },
  {
    "name": "Jetpack Compose",
    "symbol": "JC",
    "color": "#6aa6ff",
    "category": "mobile",
    "logo": "/assets/logos/jetpack-compose.png",
    "lightPlate": false
  },
  {
    "name": "Ionic",
    "symbol": "Io",
    "color": "#6aa6ff",
    "category": "mobile",
    "logo": "/assets/logos/ionic.png",
    "lightPlate": true
  },
  {
    "name": "Artificial Intelligence",
    "symbol": "AI",
    "color": "#a78bfa",
    "category": "data",
    "icon": "brain"
  },
  {
    "name": "Machine Learning",
    "symbol": "ML",
    "color": "#34d399",
    "category": "data",
    "icon": "nodes"
  },
  {
    "name": "Deep Learning",
    "symbol": "DL",
    "color": "#f472b6",
    "category": "data",
    "icon": "layers"
  },
  {
    "name": "Data Science",
    "symbol": "DS",
    "color": "#38bdf8",
    "category": "data",
    "icon": "chart-line"
  },
  {
    "name": "Data Analysis",
    "symbol": "DA",
    "color": "#fbbf24",
    "category": "data",
    "icon": "chart-bar"
  },
  {
    "name": "TensorFlow",
    "symbol": "TF",
    "color": "#ffa040",
    "category": "data",
    "logo": "/assets/logos/tensorflow.png",
    "lightPlate": false
  },
  {
    "name": "PyTorch",
    "symbol": "PT",
    "color": "#ff7a59",
    "category": "data",
    "logo": "/assets/logos/pytorch.png",
    "lightPlate": false
  },
  {
    "name": "Pandas",
    "symbol": "Pd",
    "color": "#7a6fd0",
    "category": "data",
    "logo": "/assets/logos/pandas.png",
    "lightPlate": true
  },
  {
    "name": "NumPy",
    "symbol": "Np",
    "color": "#4dabcf",
    "category": "data",
    "logo": "/assets/logos/numpy.png",
    "lightPlate": false
  },
  {
    "name": "Scikit-learn",
    "symbol": "Sk",
    "color": "#f7931e",
    "category": "data",
    "logo": "/assets/logos/scikit-learn.png",
    "lightPlate": true
  },
  {
    "name": "Power BI",
    "symbol": "BI",
    "color": "#f2c811",
    "category": "data",
    "logo": "/assets/logos/power-bi.png",
    "lightPlate": false
  },
  {
    "name": "Tableau",
    "symbol": "Tb",
    "color": "#e97627",
    "category": "data",
    "logo": "/assets/logos/tableau.png",
    "lightPlate": true
  },
  {
    "name": "Microsoft Excel",
    "symbol": "Xl",
    "color": "#4caf7d",
    "category": "data",
    "logo": "/assets/logos/excel.png",
    "lightPlate": false
  },
  {
    "name": "Big Data",
    "symbol": "BD",
    "color": "#f59e0b",
    "category": "data",
    "icon": "database-stack"
  },
  {
    "name": "Git",
    "symbol": "Git",
    "color": "#f05033",
    "category": "tools",
    "logo": "/assets/logos/git.png",
    "lightPlate": false
  },
  {
    "name": "GitHub",
    "symbol": "GH",
    "color": "#ffffff",
    "category": "tools",
    "logo": "/assets/logos/github.png",
    "lightPlate": true
  },
  {
    "name": "GitLab",
    "symbol": "GL",
    "color": "#fc6d26",
    "category": "tools",
    "logo": "/assets/logos/gitlab.png",
    "lightPlate": false
  },
  {
    "name": "Docker",
    "symbol": "Dk",
    "color": "#2496ed",
    "category": "tools",
    "logo": "/assets/logos/docker.png",
    "lightPlate": false
  },
  {
    "name": "Kubernetes",
    "symbol": "K8s",
    "color": "#6aa6ff",
    "category": "tools",
    "logo": "/assets/logos/kubernetes.png",
    "lightPlate": false
  },
  {
    "name": "Linux",
    "symbol": "Lx",
    "color": "#fcc624",
    "category": "tools",
    "logo": "/assets/logos/linux.png",
    "lightPlate": false
  },
  {
    "name": "AWS",
    "symbol": "AWS",
    "color": "#ff9900",
    "category": "tools",
    "logo": "/assets/logos/aws.png",
    "lightPlate": true
  },
  {
    "name": "Microsoft Azure",
    "symbol": "Az",
    "color": "#4aa8e8",
    "category": "tools",
    "logo": "/assets/logos/azure.png",
    "lightPlate": false
  },
  {
    "name": "Google Cloud",
    "symbol": "GCP",
    "color": "#6aa6ff",
    "category": "tools",
    "logo": "/assets/logos/google-cloud.png",
    "lightPlate": false
  },
  {
    "name": "Firebase",
    "symbol": "Fb",
    "color": "#ffca28",
    "category": "tools",
    "logo": "/assets/logos/firebase.png",
    "lightPlate": false
  },
  {
    "name": "MySQL",
    "symbol": "My",
    "color": "#6aa6c7",
    "category": "tools",
    "logo": "/assets/logos/mysql.png",
    "lightPlate": true
  },
  {
    "name": "PostgreSQL",
    "symbol": "Pg",
    "color": "#6a9ac7",
    "category": "tools",
    "logo": "/assets/logos/postgresql.png",
    "lightPlate": false
  },
  {
    "name": "MongoDB",
    "symbol": "Mg",
    "color": "#47a248",
    "category": "tools",
    "logo": "/assets/logos/mongodb.png",
    "lightPlate": false
  },
  {
    "name": "Redis",
    "symbol": "Rd",
    "color": "#ff6b5e",
    "category": "tools",
    "logo": "/assets/logos/redis.png",
    "lightPlate": false
  },
  {
    "name": "SQLite",
    "symbol": "SQ",
    "color": "#4aa8e8",
    "category": "tools",
    "logo": "/assets/logos/sqlite.png",
    "lightPlate": false
  },
  {
    "name": "Oracle Database",
    "symbol": "Or",
    "color": "#ff5a5a",
    "category": "tools",
    "logo": "/assets/logos/oracle.png",
    "lightPlate": true
  },
  {
    "name": "SQL Server",
    "symbol": "SS",
    "color": "#ff6b5e",
    "category": "tools",
    "logo": "/assets/logos/sql-server.png",
    "lightPlate": false
  },
  {
    "name": "MariaDB",
    "symbol": "Ma",
    "color": "#c0765a",
    "category": "tools",
    "logo": "/assets/logos/mariadb.png",
    "lightPlate": true
  },
  {
    "name": "Supabase",
    "symbol": "Su",
    "color": "#3ecf8e",
    "category": "tools",
    "logo": "/assets/logos/supabase.png",
    "lightPlate": false
  },
  {
    "name": "Vercel",
    "symbol": "V",
    "color": "#ffffff",
    "category": "tools",
    "logo": "/assets/logos/vercel.png",
    "lightPlate": true
  },
  {
    "name": "Netlify",
    "symbol": "Ne",
    "color": "#00c7b7",
    "category": "tools",
    "logo": "/assets/logos/netlify.png",
    "lightPlate": true
  },
  {
    "name": "Jenkins",
    "symbol": "Jk",
    "color": "#ff7a6e",
    "category": "tools",
    "logo": "/assets/logos/jenkins.png",
    "lightPlate": false
  },
  {
    "name": "Terraform",
    "symbol": "Tf",
    "color": "#a678e0",
    "category": "tools",
    "logo": "/assets/logos/terraform.png",
    "lightPlate": false
  },
  {
    "name": "Postman",
    "symbol": "Pm",
    "color": "#ff6c37",
    "category": "tools",
    "logo": "/assets/logos/postman.png",
    "lightPlate": false
  },
  {
    "name": "UI/UX Design",
    "symbol": "UX",
    "color": "#f472b6",
    "category": "design",
    "icon": "pen-tool"
  },
  {
    "name": "Figma",
    "symbol": "Fg",
    "color": "#a259ff",
    "category": "design",
    "logo": "/assets/logos/figma.png",
    "lightPlate": false
  },
  {
    "name": "Adobe Photoshop",
    "symbol": "Ps",
    "color": "#31a8ff",
    "category": "design",
    "logo": "/assets/logos/photoshop.png",
    "lightPlate": true
  },
  {
    "name": "Adobe Illustrator",
    "symbol": "Ai",
    "color": "#ff9a00",
    "category": "design",
    "logo": "/assets/logos/illustrator.png",
    "lightPlate": true
  },
  {
    "name": "Graphic Design",
    "symbol": "GD",
    "color": "#fb7185",
    "category": "design",
    "icon": "palette"
  },
  {
    "name": "Software Engineering",
    "symbol": "SE",
    "color": "#38bdf8",
    "category": "design",
    "icon": "gears"
  },
  {
    "name": "IoT",
    "symbol": "IoT",
    "color": "#f59e0b",
    "category": "design",
    "icon": "iot"
  },
  {
    "name": "Cyber Security",
    "symbol": "CS",
    "color": "#34d399",
    "category": "security",
    "icon": "shield"
  },
  {
    "name": "Ethical Hacking",
    "symbol": "EH",
    "color": "#22c55e",
    "category": "security",
    "icon": "bug"
  },
  {
    "name": "Blockchain",
    "symbol": "Bc",
    "color": "#f7931a",
    "category": "design",
    "icon": "blocks"
  },
  {
    "name": "DevOps",
    "symbol": "DO",
    "color": "#0ea5e9",
    "category": "design",
    "icon": "infinity"
  },
  {
    "name": "Software Testing & QA",
    "symbol": "QA",
    "color": "#a3e635",
    "category": "design",
    "icon": "clipboard-check"
  },
  {
    "name": "System Design",
    "symbol": "SD",
    "color": "#818cf8",
    "category": "design",
    "icon": "blueprint"
  },
  {
    "name": "Cloud Computing",
    "symbol": "CC",
    "color": "#60a5fa",
    "category": "design",
    "icon": "cloud"
  },
  {
    "name": "Digital Marketing",
    "symbol": "DM",
    "color": "#facc15",
    "category": "design",
    "icon": "megaphone"
  },
  {
    "name": "Video Editing",
    "symbol": "VE",
    "color": "#e879f9",
    "category": "design",
    "icon": "clapper"
  },
  {
    "name": "Network Security",
    "symbol": "NS",
    "color": "#38bdf8",
    "category": "security",
    "icon": "shield"
  },
  {
    "name": "Penetration Testing",
    "symbol": "PT",
    "color": "#f87171",
    "category": "security",
    "icon": "bug"
  },
  {
    "name": "Digital Forensics",
    "symbol": "DF",
    "color": "#a78bfa",
    "category": "security",
    "icon": "regex"
  },
  {
    "name": "Cryptography",
    "symbol": "Cr",
    "color": "#fbbf24",
    "category": "security",
    "icon": "lock"
  },
  {
    "name": "Security Operations (SOC)",
    "symbol": "SOC",
    "color": "#34d399",
    "category": "security",
    "icon": "radar"
  },
  {
    "name": "Web Application Security",
    "symbol": "WAS",
    "color": "#fb7185",
    "category": "security",
    "icon": "shield"
  },
  {
    "name": "Malware Analysis",
    "symbol": "MA",
    "color": "#ef4444",
    "category": "security",
    "icon": "bug"
  },
  {
    "name": "Cloud Security",
    "symbol": "CS",
    "color": "#60a5fa",
    "category": "security",
    "icon": "cloud"
  },
  {
    "name": "CompTIA Security+",
    "symbol": "S+",
    "color": "#e11d48",
    "category": "security",
    "icon": "shield"
  },
  {
    "name": "Data Analyst",
    "symbol": "DA",
    "color": "#38bdf8",
    "category": "data",
    "icon": "chart-bar"
  },
  {
    "name": "Statistics",
    "symbol": "St",
    "color": "#818cf8",
    "category": "data",
    "icon": "chart-line"
  },
  {
    "name": "Data Visualization",
    "symbol": "DV",
    "color": "#f472b6",
    "category": "data",
    "icon": "chart-bar"
  },
  {
    "name": "Apache Spark",
    "symbol": "Sp",
    "color": "#e25a1c",
    "category": "data",
    "logo": "/assets/logos/apache-spark.png",
    "lightPlate": false
  },
  {
    "name": "Apache Kafka",
    "symbol": "Kf",
    "color": "#ffffff",
    "category": "data",
    "logo": "/assets/logos/apache-kafka.png",
    "lightPlate": true
  },
  {
    "name": "Hadoop",
    "symbol": "Hd",
    "color": "#fbbf24",
    "category": "data",
    "logo": "/assets/logos/hadoop.png",
    "lightPlate": false
  },
  {
    "name": "Data Engineering",
    "symbol": "DE",
    "color": "#2dd4bf",
    "category": "data",
    "icon": "layers"
  },
  {
    "name": "Apache Airflow",
    "symbol": "Af",
    "color": "#017cee",
    "category": "data",
    "logo": "/assets/logos/apache-airflow.png",
    "lightPlate": false
  },
  {
    "name": "dbt",
    "symbol": "dbt",
    "color": "#ff694b",
    "category": "data",
    "icon": "layers"
  },
  {
    "name": "Looker Studio",
    "symbol": "LS",
    "color": "#4285f4",
    "category": "data",
    "logo": "/assets/logos/looker-studio.png",
    "lightPlate": false
  },
  {
    "name": "Apache Cassandra",
    "symbol": "Ca",
    "color": "#1287b1",
    "category": "tools",
    "logo": "/assets/logos/apache-cassandra.png",
    "lightPlate": false
  },
  {
    "name": "Amazon DynamoDB",
    "symbol": "Dy",
    "color": "#527fff",
    "category": "tools",
    "icon": "database-stack"
  },
  {
    "name": "Elasticsearch",
    "symbol": "Es",
    "color": "#00bfb3",
    "category": "tools",
    "logo": "/assets/logos/elasticsearch.png",
    "lightPlate": false
  },
  {
    "name": "Neo4j",
    "symbol": "N4",
    "color": "#008cc1",
    "category": "tools",
    "logo": "/assets/logos/neo4j.png",
    "lightPlate": true
  },
  {
    "name": "ClickHouse",
    "symbol": "CH",
    "color": "#faff69",
    "category": "tools",
    "logo": "/assets/logos/clickhouse.png",
    "lightPlate": false
  },
  {
    "name": "Snowflake",
    "symbol": "Sf",
    "color": "#29b5e8",
    "category": "tools",
    "logo": "/assets/logos/snowflake.png",
    "lightPlate": false
  },
  {
    "name": "Google BigQuery",
    "symbol": "BQ",
    "color": "#669df6",
    "category": "tools",
    "logo": "/assets/logos/bigquery.png",
    "lightPlate": false
  },
  {
    "name": "Database Design",
    "symbol": "DB",
    "color": "#f59e0b",
    "category": "tools",
    "icon": "database"
  },
  {
    "name": "Firestore",
    "symbol": "Fs",
    "color": "#ffca28",
    "category": "tools",
    "logo": "/assets/logos/firebase.png",
    "lightPlate": false
  },
  {
    "name": "Visual Studio Code",
    "symbol": "VS",
    "color": "#007acc",
    "category": "tools",
    "logo": "/assets/logos/vscode.png",
    "lightPlate": false
  },
  {
    "name": "Ansible",
    "symbol": "An",
    "color": "#ee0000",
    "category": "tools",
    "logo": "/assets/logos/ansible.png",
    "lightPlate": true
  },
  {
    "name": "Nginx",
    "symbol": "Nx",
    "color": "#009639",
    "category": "tools",
    "logo": "/assets/logos/nginx.png",
    "lightPlate": false
  },
  {
    "name": "Prometheus",
    "symbol": "Pr",
    "color": "#e6522c",
    "category": "tools",
    "logo": "/assets/logos/prometheus.png",
    "lightPlate": false
  },
  {
    "name": "Grafana",
    "symbol": "Gr",
    "color": "#f46800",
    "category": "tools",
    "logo": "/assets/logos/grafana.png",
    "lightPlate": false
  },
  {
    "name": "GitHub Actions",
    "symbol": "GA",
    "color": "#2088ff",
    "category": "tools",
    "logo": "/assets/logos/github-actions.png",
    "lightPlate": false
  },
  {
    "name": "CI/CD Pipelines",
    "symbol": "CI",
    "color": "#22d3ee",
    "category": "tools",
    "icon": "infinity"
  },
  {
    "name": "Data Structures & Algorithms",
    "symbol": "DSA",
    "color": "#facc15",
    "category": "core",
    "icon": "nodes"
  },
  {
    "name": "Computer Networks",
    "symbol": "CN",
    "color": "#38bdf8",
    "category": "core",
    "icon": "api"
  },
  {
    "name": "Operating Systems",
    "symbol": "OS",
    "color": "#a3e635",
    "category": "core",
    "icon": "cpu"
  },
  {
    "name": "Object-Oriented Programming",
    "symbol": "OOP",
    "color": "#fb923c",
    "category": "core",
    "icon": "blocks"
  },
  {
    "name": "Computer Architecture",
    "symbol": "CA",
    "color": "#e879f9",
    "category": "core",
    "icon": "cpu"
  }
];

/** Inline SVG paths for generic subject icons (24x24 stroke icons). */
export const courseIcons: Record<string, string> = {
  "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5\"/><path d=\"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>",
  "cpu": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"4\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4\"/>",
  "macro": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/><path d=\"m9.5 13-2 2 2 2M14.5 13l2 2-2 2\"/>",
  "code": "<path d=\"m8 6-6 6 6 6M16 6l6 6-6 6\"/>",
  "terminal": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"m7 9 3 3-3 3M12.5 15H17\"/>",
  "parens": "<path d=\"M9 4c-2 2-3 5-3 8s1 6 3 8M15 4c2 2 3 5 3 8s-1 6-3 8\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "lambda": "<path d=\"M7 21c3.5-4.5 6-10 7.5-17M10 13l7 8\"/>",
  "circuit": "<path d=\"M2 12h4l2.5-7 4 14 3-10 2 3H22\"/>",
  "regex": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m21 21-4.3-4.3M11 8v6M8.5 9.5l5 3M13.5 9.5l-5 3\"/>",
  "api": "<circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"18\" r=\"3\"/><path d=\"m8.7 10.5 6.6-3M8.7 13.5l6.6 3\"/>",
  "phone-atom": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M11 18.5h2\"/><circle cx=\"12\" cy=\"10\" r=\"1.4\"/><ellipse cx=\"12\" cy=\"10\" rx=\"4\" ry=\"1.7\" transform=\"rotate(-30 12 10)\"/>",
  "devices": "<rect x=\"2\" y=\"4\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M6 19h6\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"11\" rx=\"1.5\"/>",
  "layout": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M9 21V9\"/>",
  "brain": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 8V5\"/><circle cx=\"12\" cy=\"3.5\" r=\"1.2\"/><path d=\"M9 13h.01M15 13h.01M9.5 16.5h5\"/>",
  "nodes": "<circle cx=\"5\" cy=\"6\" r=\"2.5\"/><circle cx=\"19\" cy=\"6\" r=\"2.5\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\"/><path d=\"M7.5 6h9M6.3 8.2l4.2 7.4M17.7 8.2l-4.2 7.4\"/>",
  "layers": "<path d=\"m12 2 10 5-10 5L2 7z\"/><path d=\"m2 12 10 5 10-5M2 17l10 5 10-5\"/>",
  "chart-line": "<path d=\"M3 3v18h18\"/><path d=\"m7 15 4-5 3 3 5-7\"/>",
  "chart-bar": "<path d=\"M3 3v18h18\"/><path d=\"M8 20v-6M13 20V9M18 20v-9\"/>",
  "database-stack": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"7\" rx=\"2\"/><rect x=\"3\" y=\"13\" width=\"18\" height=\"7\" rx=\"2\"/><path d=\"M7 7.5h.01M7 16.5h.01\"/>",
  "pen-tool": "<rect x=\"3\" y=\"3\" width=\"11\" height=\"11\" rx=\"2\"/><circle cx=\"16\" cy=\"16\" r=\"5\"/>",
  "palette": "<path d=\"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5S14.5 14 16 14h1a4 4 0 0 0 4-4c0-4-4-7-9-7z\"/><circle cx=\"7.5\" cy=\"10.5\" r=\"1.1\"/><circle cx=\"12\" cy=\"7.5\" r=\"1.1\"/><circle cx=\"16.5\" cy=\"10.5\" r=\"1.1\"/>",
  "gears": "<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><circle cx=\"12\" cy=\"12\" r=\"6.8\"/><path d=\"M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8\"/>",
  "iot": "<circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2\"/>",
  "shield": "<path d=\"m12 3 7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>",
  "bug": "<path d=\"M8 8a4 4 0 0 1 8 0\"/><path d=\"M7 10h10v6a5 5 0 0 1-10 0z\"/><path d=\"M12 10v11M7 13H3M7 17l-3 3M17 13h4M17 17l3 3\"/>",
  "blocks": "<rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"8\" y=\"3\" width=\"8\" height=\"8\" rx=\"1\"/>",
  "infinity": "<path d=\"M18.2 8c2 0 3.8 1.5 3.8 4s-1.8 4-3.8 4c-4.5 0-6.7-8-11.4-8C4.8 8 3 9.5 3 12s1.8 4 3.8 4c4.7 0 6.9-8 11.4-8z\"/>",
  "clipboard-check": "<rect x=\"6\" y=\"4\" width=\"12\" height=\"17\" rx=\"2\"/><path d=\"M9.5 4a2.8 2.8 0 0 1 5 0\"/><path d=\"m9.5 14 2 2 3.5-4\"/>",
  "blueprint": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 8v3M6 11h12M6 11v5M18 11v5\"/>",
  "cloud": "<path d=\"M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z\"/>",
  "megaphone": "<path d=\"M3 11v3l4 1 2 6h2l-1.8-5.6L21 18V5L7 10H3z\"/><path d=\"M7 10v5\"/>",
  "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/><circle cx=\"12\" cy=\"15.5\" r=\"1.4\"/>",
  "radar": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><path d=\"M12 12 19 5\"/><circle cx=\"16.5\" cy=\"14.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "clapper": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21\"/>"
};

/**
 * URL slug for a course detail page (/courses/<slug>). Deterministic and
 * unique across all 220 subjects (asserted in tests/phase4.test.ts).
 * Symbols are spelled out so C, C++ and C# never collide.
 */
const COURSE_SLUG_OVERRIDES: Record<string, string> = {
  "C++": "c-plus-plus",
  "C#": "c-sharp",
  "F#": "f-sharp",
  "Bash/Shell": "bash-shell",
  "UI/UX Design": "ui-ux-design",
  "Software Testing & QA": "software-testing-and-qa",
};

export function courseSlug(name: string): string {
  const override = COURSE_SLUG_OVERRIDES[name];
  if (override) return override;
  return name
    .toLowerCase()
    .replace(/\+\+/g, "-plus-plus")
    .replace(/#/g, "-sharp")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function courseBySlug(slug: string): Course | undefined {
  return courses.find((c) => courseSlug(c.name) === slug);
}

/** Same-category neighbours, rotated so every course gets a stable set. */
export function relatedCourses(course: Course, count = 8): Course[] {
  const peers = courses.filter(
    (c) => c.category === course.category && c.name !== course.name,
  );
  if (peers.length <= count) return peers;
  // Match by name: the course may arrive as a serialized copy (server ->
  // client component props), so reference identity cannot be relied on.
  const ownIndex = courses.findIndex((c) => c.name === course.name);
  const start = (ownIndex < 0 ? 0 : ownIndex) % peers.length;
  return Array.from({ length: count }, (_, i) => peers[(start + i) % peers.length]!);
}
