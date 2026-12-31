/**
 * Free learning resources per course: official documentation and legally
 * free PDFs/books, linked to their original publishers (never mirrored).
 * Every URL was verified to resolve when curated (2026-12-31): 444
 * resources across 146 courses; 75 courses have an external
 * PDF, the rest rely on official docs plus the WHYTRL outline PDF.
 * No Bangla material was included: none could be verified as genuinely
 * available, so all listed resources are English.
 */
export interface CourseResource {
  title: string;
  url: string;
  kind: "pdf" | "docs" | "book";
  source: string;
  language: string;
}

export const courseResources: Record<string, CourseResource[]> = {
  "HTML5": [
    {
      "title": "HTML — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    },
    {
      "title": "WHATWG HTML Living Standard (print PDF)",
      "url": "https://html.spec.whatwg.org/print.pdf",
      "kind": "pdf",
      "source": "WHATWG",
      "language": "English"
    },
    {
      "title": "HTML Living Standard",
      "url": "https://html.spec.whatwg.org/multipage/",
      "kind": "docs",
      "source": "WHATWG",
      "language": "English"
    }
  ],
  "CSS3": [
    {
      "title": "CSS — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    },
    {
      "title": "CSS Snapshot 2024",
      "url": "https://www.w3.org/TR/css-2024/",
      "kind": "docs",
      "source": "W3C",
      "language": "English"
    },
    {
      "title": "CSS 2.2 Specification (PDF)",
      "url": "https://www.w3.org/TR/CSS22/css2.pdf",
      "kind": "pdf",
      "source": "W3C",
      "language": "English"
    }
  ],
  "JavaScript": [
    {
      "title": "JavaScript — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    },
    {
      "title": "ECMAScript 2024 Language Specification (PDF)",
      "url": "https://www.ecma-international.org/wp-content/uploads/ECMA-262_15th_edition_june_2024.pdf",
      "kind": "pdf",
      "source": "Ecma International",
      "language": "English"
    },
    {
      "title": "JavaScript Guide — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    }
  ],
  "TypeScript": [
    {
      "title": "TypeScript Documentation",
      "url": "https://www.typescriptlang.org/docs/",
      "kind": "docs",
      "source": "Microsoft / TypeScript",
      "language": "English"
    },
    {
      "title": "TypeScript Handbook",
      "url": "https://www.typescriptlang.org/docs/handbook/intro.html",
      "kind": "docs",
      "source": "Microsoft / TypeScript",
      "language": "English"
    },
    {
      "title": "TypeScript Deep Dive (free online book)",
      "url": "https://basarat.gitbook.io/typescript/",
      "kind": "book",
      "source": "Basarat Ali Syed",
      "language": "English"
    }
  ],
  "Python": [
    {
      "title": "Python 3 Documentation",
      "url": "https://docs.python.org/3/",
      "kind": "docs",
      "source": "Python Software Foundation",
      "language": "English"
    },
    {
      "title": "Think Python, 2nd Edition (free PDF)",
      "url": "https://greenteapress.com/thinkpython2/thinkpython2.pdf",
      "kind": "book",
      "source": "Allen B. Downey / Green Tea Press",
      "language": "English"
    },
    {
      "title": "The Python Tutorial",
      "url": "https://docs.python.org/3/tutorial/index.html",
      "kind": "docs",
      "source": "Python Software Foundation",
      "language": "English"
    }
  ],
  "Java": [
    {
      "title": "Java Documentation",
      "url": "https://docs.oracle.com/en/java/",
      "kind": "docs",
      "source": "Oracle",
      "language": "English"
    },
    {
      "title": "The Java Language Specification, Java SE 21 (PDF)",
      "url": "https://docs.oracle.com/javase/specs/jls/se21/jls21.pdf",
      "kind": "pdf",
      "source": "Oracle",
      "language": "English"
    },
    {
      "title": "The Java Tutorials",
      "url": "https://docs.oracle.com/javase/tutorial/",
      "kind": "docs",
      "source": "Oracle",
      "language": "English"
    }
  ],
  "C": [
    {
      "title": "C Language Reference — Microsoft Learn",
      "url": "https://learn.microsoft.com/en-us/cpp/c-language/?view=msvc-170",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "ISO C Committee (WG14)",
      "url": "https://www.open-std.org/jtc1/sc22/wg14/",
      "kind": "docs",
      "source": "ISO/IEC JTC1/SC22/WG14",
      "language": "English"
    },
    {
      "title": "C23 Standard Draft N3220 (PDF)",
      "url": "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf",
      "kind": "pdf",
      "source": "ISO C Committee (WG14)",
      "language": "English"
    }
  ],
  "C++": [
    {
      "title": "C++ Language Reference — Microsoft Learn",
      "url": "https://learn.microsoft.com/en-us/cpp/cpp/cpp-language-reference?view=msvc-170",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "ISO C++ Committee (WG21)",
      "url": "https://www.open-std.org/jtc1/sc22/wg21/",
      "kind": "docs",
      "source": "ISO/IEC JTC1/SC22/WG21",
      "language": "English"
    },
    {
      "title": "C++23 Standard Draft N4950 (PDF)",
      "url": "https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2023/n4950.pdf",
      "kind": "pdf",
      "source": "ISO C++ Committee (WG21)",
      "language": "English"
    }
  ],
  "C#": [
    {
      "title": "C# Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "ECMA-334 C# Language Specification, 7th Edition (PDF)",
      "url": "https://www.ecma-international.org/wp-content/uploads/ECMA-334_7th_edition_december_2023.pdf",
      "kind": "pdf",
      "source": "Ecma International",
      "language": "English"
    },
    {
      "title": "C# Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    }
  ],
  "PHP": [
    {
      "title": "PHP Manual",
      "url": "https://www.php.net/manual/en/",
      "kind": "docs",
      "source": "The PHP Group",
      "language": "English"
    },
    {
      "title": "PHP Documentation Downloads",
      "url": "https://www.php.net/docs.php",
      "kind": "docs",
      "source": "The PHP Group",
      "language": "English"
    },
    {
      "title": "PHP: The Right Way (free online book)",
      "url": "https://phptherightway.com/",
      "kind": "book",
      "source": "Josh Lockhart & PHP Community",
      "language": "English"
    }
  ],
  "Go": [
    {
      "title": "Go Documentation",
      "url": "https://go.dev/doc/",
      "kind": "docs",
      "source": "The Go Project",
      "language": "English"
    },
    {
      "title": "The Go Programming Language Specification",
      "url": "https://go.dev/ref/spec",
      "kind": "docs",
      "source": "The Go Project",
      "language": "English"
    },
    {
      "title": "The Little Go Book (free PDF)",
      "url": "https://www.openmymind.net/assets/go/go.pdf",
      "kind": "book",
      "source": "Karl Seguin",
      "language": "English"
    }
  ],
  "Rust": [
    {
      "title": "The Rust Programming Language (The Book)",
      "url": "https://doc.rust-lang.org/book/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English"
    },
    {
      "title": "Rust by Example",
      "url": "https://doc.rust-lang.org/rust-by-example/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English"
    },
    {
      "title": "The Rust Reference",
      "url": "https://doc.rust-lang.org/reference/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English"
    }
  ],
  "Swift": [
    {
      "title": "The Swift Programming Language",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "docs",
      "source": "Swift.org / Apple",
      "language": "English"
    },
    {
      "title": "A Swift Tour",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour",
      "kind": "docs",
      "source": "Swift.org / Apple",
      "language": "English"
    },
    {
      "title": "Swift Documentation",
      "url": "https://www.swift.org/documentation/",
      "kind": "docs",
      "source": "Swift.org",
      "language": "English"
    }
  ],
  "Kotlin": [
    {
      "title": "Kotlin Documentation",
      "url": "https://kotlinlang.org/docs/home.html",
      "kind": "docs",
      "source": "JetBrains / Kotlin",
      "language": "English"
    },
    {
      "title": "Kotlin Language Reference (PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "JetBrains / Kotlin",
      "language": "English"
    },
    {
      "title": "Kotlin Language Specification",
      "url": "https://kotlinlang.org/spec/",
      "kind": "docs",
      "source": "JetBrains / Kotlin",
      "language": "English"
    }
  ],
  "Dart": [
    {
      "title": "Dart Guides",
      "url": "https://dart.dev/guides",
      "kind": "docs",
      "source": "Dart / Google",
      "language": "English"
    },
    {
      "title": "A Tour of the Dart Language",
      "url": "https://dart.dev/language",
      "kind": "docs",
      "source": "Dart / Google",
      "language": "English"
    },
    {
      "title": "Dart Language Specification, Draft (PDF)",
      "url": "https://dart.dev/guides/language/specifications/DartLangSpecDraft.pdf",
      "kind": "pdf",
      "source": "Dart / Google",
      "language": "English"
    }
  ],
  "Ruby": [
    {
      "title": "Ruby Documentation",
      "url": "https://www.ruby-lang.org/en/documentation/",
      "kind": "docs",
      "source": "Ruby Community",
      "language": "English"
    },
    {
      "title": "Ruby API Documentation",
      "url": "https://docs.ruby-lang.org/en/master/",
      "kind": "docs",
      "source": "Ruby Community",
      "language": "English"
    },
    {
      "title": "Why's (Poignant) Guide to Ruby (free online book)",
      "url": "https://poignant.guide/book/",
      "kind": "book",
      "source": "why the lucky stiff",
      "language": "English"
    }
  ],
  "Scala": [
    {
      "title": "Scala Documentation",
      "url": "https://docs.scala-lang.org/",
      "kind": "docs",
      "source": "Scala Center / EPFL",
      "language": "English"
    },
    {
      "title": "Tour of Scala",
      "url": "https://docs.scala-lang.org/tour/tour-of-scala.html",
      "kind": "docs",
      "source": "Scala Center",
      "language": "English"
    },
    {
      "title": "Scala 2.13 Language Specification (PDF)",
      "url": "https://scala-lang.org/files/archive/spec/2.13/spec.pdf",
      "kind": "pdf",
      "source": "Scala / EPFL",
      "language": "English"
    }
  ],
  "Perl": [
    {
      "title": "Perl Documentation (perldoc)",
      "url": "https://perldoc.perl.org/",
      "kind": "docs",
      "source": "The Perl Foundation",
      "language": "English"
    },
    {
      "title": "Perl Introduction",
      "url": "https://perldoc.perl.org/perlintro",
      "kind": "docs",
      "source": "The Perl Foundation",
      "language": "English"
    },
    {
      "title": "Modern Perl (free PDF, CC BY-NC-ND)",
      "url": "https://www.onyxneon.com/downloads/modern_perl_ebook.pdf",
      "kind": "book",
      "source": "chromatic / Onyx Neon Press",
      "language": "English"
    }
  ],
  "R": [
    {
      "title": "R Manuals",
      "url": "https://cran.r-project.org/manuals.html",
      "kind": "docs",
      "source": "CRAN / R Project",
      "language": "English"
    },
    {
      "title": "An Introduction to R (PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-intro.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN",
      "language": "English"
    },
    {
      "title": "The R Language Definition (PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-lang.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN",
      "language": "English"
    }
  ],
  "MATLAB": [
    {
      "title": "MATLAB Academy / Onramp (MathWorks)",
      "url": "https://matlabacademy.mathworks.com/",
      "kind": "docs",
      "source": "MathWorks",
      "language": "English"
    },
    {
      "title": "MATLAB Primer (PDF)",
      "url": "https://people.ohio.edu/williams/html/PDF/MATLABPrimer.pdf",
      "kind": "pdf",
      "source": "Ohio University",
      "language": "English"
    },
    {
      "title": "MATLAB Primer (Berkeley)",
      "url": "https://eml.berkeley.edu/~mcfadden/e240a_sp98/matlab-primer.html",
      "kind": "docs",
      "source": "UC Berkeley",
      "language": "English"
    }
  ],
  "SQL": [
    {
      "title": "PostgreSQL Documentation",
      "url": "https://www.postgresql.org/docs/current/",
      "kind": "docs",
      "source": "PostgreSQL Global Development Group",
      "language": "English"
    },
    {
      "title": "PostgreSQL 17 Documentation (PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/17/postgresql-17-A4.pdf",
      "kind": "pdf",
      "source": "PostgreSQL Global Development Group",
      "language": "English"
    },
    {
      "title": "SQLite Documentation",
      "url": "https://www.sqlite.org/docs.html",
      "kind": "docs",
      "source": "SQLite Consortium",
      "language": "English"
    }
  ],
  "Bash/Shell": [
    {
      "title": "Bash Reference Manual (author's site)",
      "url": "https://tiswww.case.edu/php/chet/bash/bashref.html",
      "kind": "docs",
      "source": "Chet Ramey / Case Western Reserve University",
      "language": "English"
    },
    {
      "title": "Bash Guide for Beginners (PDF)",
      "url": "https://tldp.org/LDP/Bash-Beginners-Guide/Bash-Beginners-Guide.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English"
    },
    {
      "title": "Advanced Bash-Scripting Guide (PDF)",
      "url": "https://tldp.org/LDP/abs/abs-guide.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English"
    }
  ],
  "PowerShell": [
    {
      "title": "PowerShell Documentation",
      "url": "https://learn.microsoft.com/en-us/powershell/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "PowerShell 101",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "PowerShell Scripting Reference",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/overview",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    }
  ],
  "Objective-C": [
    {
      "title": "Objective-C — Apple Developer Documentation",
      "url": "https://developer.apple.com/documentation/objectivec",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "Programming with Objective-C (Apple Archive)",
      "url": "https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "Objective-C Runtime Programming Guide (Apple Archive)",
      "url": "https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjCRuntimeGuide/Introduction/Introduction.html",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    }
  ],
  "Assembly": [
    {
      "title": "NASM Documentation",
      "url": "https://www.nasm.us/doc/",
      "kind": "docs",
      "source": "NASM Project",
      "language": "English"
    },
    {
      "title": "NASM Manual (PDF)",
      "url": "https://www.nasm.us/xdoc/2.16.03/nasmdoc.pdf",
      "kind": "pdf",
      "source": "NASM Project",
      "language": "English"
    },
    {
      "title": "x86 Assembly Guide (University of Virginia)",
      "url": "https://www.cs.virginia.edu/~evans/cs216/guides/x86.html",
      "kind": "docs",
      "source": "University of Virginia",
      "language": "English"
    }
  ],
  "Visual Basic": [
    {
      "title": "Visual Basic Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Visual Basic Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Visual Basic Language Specification 11.0 (PDF)",
      "url": "https://raw.githubusercontent.com/ljw1004/vbspec/gh-pages/Visual%20Basic%20Language%20Specification.pdf",
      "kind": "pdf",
      "source": "Microsoft (specification)",
      "language": "English"
    }
  ],
  "VBA": [
    {
      "title": "VBA Language Reference",
      "url": "https://learn.microsoft.com/en-us/office/vba/api/overview/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Getting Started with VBA in Office",
      "url": "https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "MS-VBAL: VBA Language Specification (PDF)",
      "url": "https://officeprotocoldoc.z19.web.core.windows.net/files/MS-VBAL/%5bMS-VBAL%5d-240521.pdf",
      "kind": "pdf",
      "source": "Microsoft Open Specifications",
      "language": "English"
    }
  ],
  "Lua": [
    {
      "title": "Lua 5.4 Reference Manual",
      "url": "https://www.lua.org/manual/5.4/",
      "kind": "docs",
      "source": "PUC-Rio / Lua.org",
      "language": "English"
    },
    {
      "title": "Programming in Lua (first edition, free online)",
      "url": "https://www.lua.org/pil/contents.html",
      "kind": "book",
      "source": "Roberto Ierusalimschy / Lua.org",
      "language": "English"
    },
    {
      "title": "Lua 5.0 Reference Manual (PDF)",
      "url": "https://www.lua.org/ftp/refman-5.0.pdf",
      "kind": "pdf",
      "source": "PUC-Rio / Lua.org",
      "language": "English"
    }
  ],
  "Haskell": [
    {
      "title": "Haskell Documentation",
      "url": "https://www.haskell.org/documentation/",
      "kind": "docs",
      "source": "Haskell.org",
      "language": "English"
    },
    {
      "title": "Haskell 2010 Language Report (PDF)",
      "url": "https://www.haskell.org/definition/haskell2010.pdf",
      "kind": "pdf",
      "source": "Haskell.org",
      "language": "English"
    },
    {
      "title": "Learn You a Haskell for Great Good! (free online book)",
      "url": "https://learnyouahaskell.github.io/chapters.html",
      "kind": "book",
      "source": "Miran Lipovaca",
      "language": "English"
    }
  ],
  "Erlang": [
    {
      "title": "Erlang/OTP Documentation",
      "url": "https://www.erlang.org/doc",
      "kind": "docs",
      "source": "Erlang/OTP Project",
      "language": "English"
    },
    {
      "title": "Learn You Some Erlang for Great Good! (free online book)",
      "url": "https://learnyousomeerlang.com/content",
      "kind": "book",
      "source": "Fred Hebert",
      "language": "English"
    },
    {
      "title": "Erlang/OTP System Documentation (PDF)",
      "url": "https://www.erlang.org/docs/26/pdf/otp-system-documentation.pdf",
      "kind": "pdf",
      "source": "Erlang/OTP Project",
      "language": "English"
    }
  ],
  "Elixir": [
    {
      "title": "Elixir Documentation",
      "url": "https://elixir-lang.org/docs.html",
      "kind": "docs",
      "source": "Elixir Project",
      "language": "English"
    },
    {
      "title": "Elixir Standard Library (HexDocs)",
      "url": "https://hexdocs.pm/elixir/Kernel.html",
      "kind": "docs",
      "source": "Elixir Project / HexDocs",
      "language": "English"
    },
    {
      "title": "Elixir School (free lessons)",
      "url": "https://elixirschool.com/en",
      "kind": "docs",
      "source": "Elixir School Community",
      "language": "English"
    }
  ],
  "Clojure": [
    {
      "title": "Clojure Guides",
      "url": "https://clojure.org/guides/getting_started",
      "kind": "docs",
      "source": "Clojure Team",
      "language": "English"
    },
    {
      "title": "Clojure Reference",
      "url": "https://clojure.org/reference/reader",
      "kind": "docs",
      "source": "Clojure Team",
      "language": "English"
    },
    {
      "title": "Clojure for the Brave and True (free online)",
      "url": "https://www.braveclojure.com/clojure-for-the-brave-and-true/",
      "kind": "book",
      "source": "Daniel Higginbotham",
      "language": "English"
    }
  ],
  "F#": [
    {
      "title": "F# Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/fsharp/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "F# Language Specification 4.1 (PDF)",
      "url": "https://fsharp.org/specs/language-spec/4.1/FSharpSpec-4.1-latest.pdf",
      "kind": "pdf",
      "source": "F# Software Foundation",
      "language": "English"
    },
    {
      "title": "F# Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    }
  ],
  "Groovy": [
    {
      "title": "Apache Groovy Documentation",
      "url": "https://groovy-lang.org/documentation.html",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English"
    },
    {
      "title": "Groovy Language Documentation",
      "url": "https://docs.groovy-lang.org/latest/html/documentation/",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English"
    },
    {
      "title": "Groovy Syntax",
      "url": "https://groovy-lang.org/syntax.html",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English"
    }
  ],
  "Julia": [
    {
      "title": "Julia Documentation",
      "url": "https://docs.julialang.org/en/v1/",
      "kind": "docs",
      "source": "The Julia Project",
      "language": "English"
    },
    {
      "title": "Julia Documentation (PDF)",
      "url": "https://raw.githubusercontent.com/JuliaLang/docs.julialang.org/assets/julia-1.13.5.pdf",
      "kind": "pdf",
      "source": "The Julia Project",
      "language": "English"
    },
    {
      "title": "Think Julia (free online book)",
      "url": "https://benlauwens.github.io/ThinkJulia.jl/latest/book.html",
      "kind": "book",
      "source": "Ben Lauwens & Allen Downey",
      "language": "English"
    }
  ],
  "Solidity": [
    {
      "title": "Solidity Documentation",
      "url": "https://docs.soliditylang.org/en/latest/",
      "kind": "docs",
      "source": "Solidity Team / Ethereum Foundation",
      "language": "English"
    },
    {
      "title": "Solidity Documentation (PDF)",
      "url": "https://docs.soliditylang.org/_/downloads/en/latest/pdf/",
      "kind": "pdf",
      "source": "Solidity Team / Ethereum Foundation",
      "language": "English"
    },
    {
      "title": "Solidity by Example",
      "url": "https://solidity-by-example.org/",
      "kind": "docs",
      "source": "Solidity by Example (community)",
      "language": "English"
    }
  ],
  "Zig": [
    {
      "title": "Zig Language Reference",
      "url": "https://ziglang.org/documentation/master/",
      "kind": "docs",
      "source": "Zig Software Foundation",
      "language": "English"
    },
    {
      "title": "Zig Standard Library Documentation",
      "url": "https://ziglang.org/documentation/master/std/",
      "kind": "docs",
      "source": "Zig Software Foundation",
      "language": "English"
    },
    {
      "title": "Zig Guide",
      "url": "https://zig.guide/",
      "kind": "docs",
      "source": "Zig Guide (community)",
      "language": "English"
    }
  ],
  "Nim": [
    {
      "title": "Nim Documentation",
      "url": "https://nim-lang.org/documentation.html",
      "kind": "docs",
      "source": "Nim Project",
      "language": "English"
    },
    {
      "title": "Nim Manual",
      "url": "https://nim-lang.org/docs/manual.html",
      "kind": "docs",
      "source": "Nim Project",
      "language": "English"
    },
    {
      "title": "Nim Basics (free tutorial)",
      "url": "https://narimiran.github.io/nim-basics/",
      "kind": "docs",
      "source": "narimiran (community)",
      "language": "English"
    }
  ],
  "Crystal": [
    {
      "title": "Crystal Language Reference",
      "url": "https://crystal-lang.org/reference/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English"
    },
    {
      "title": "Crystal API Documentation",
      "url": "https://crystal-lang.org/api/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English"
    },
    {
      "title": "Crystal Getting Started",
      "url": "https://crystal-lang.org/reference/getting_started/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English"
    }
  ],
  "D": [
    {
      "title": "D Language Specification",
      "url": "https://dlang.org/spec/spec.html",
      "kind": "docs",
      "source": "D Language Foundation",
      "language": "English"
    },
    {
      "title": "Programming in D (free PDF)",
      "url": "https://ddili.org/ders/d.en/Programming_in_D.pdf",
      "kind": "book",
      "source": "Ali Cehreli",
      "language": "English"
    },
    {
      "title": "D Language Tour",
      "url": "https://tour.dlang.org/",
      "kind": "docs",
      "source": "D Language Foundation",
      "language": "English"
    }
  ],
  "Fortran": [
    {
      "title": "Fortran-lang Learn",
      "url": "https://fortran-lang.org/learn/",
      "kind": "docs",
      "source": "Fortran-lang Community",
      "language": "English"
    },
    {
      "title": "Fortran 2018 Standard Draft 18-007r1 (PDF)",
      "url": "https://j3-fortran.org/doc/year/18/18-007r1.pdf",
      "kind": "pdf",
      "source": "J3 Fortran Committee",
      "language": "English"
    },
    {
      "title": "Fortran Quickstart Tutorial",
      "url": "https://fortran-lang.org/learn/quickstart/",
      "kind": "docs",
      "source": "Fortran-lang Community",
      "language": "English"
    }
  ],
  "COBOL": [
    {
      "title": "GnuCOBOL Guides",
      "url": "https://gnucobol.sourceforge.io/guides.html",
      "kind": "docs",
      "source": "GnuCOBOL Project",
      "language": "English"
    },
    {
      "title": "GnuCOBOL Programmer's Guide (HTML)",
      "url": "https://gnucobol.sourceforge.io/HTML/gnucobpg.html",
      "kind": "docs",
      "source": "GnuCOBOL Project",
      "language": "English"
    },
    {
      "title": "GnuCOBOL Documentation (PDF)",
      "url": "https://gnucobol.sourceforge.io/doc/gnucobol.pdf",
      "kind": "pdf",
      "source": "GnuCOBOL Project",
      "language": "English"
    }
  ],
  "Pascal": [
    {
      "title": "Free Pascal Documentation",
      "url": "https://www.freepascal.org/docs.html",
      "kind": "docs",
      "source": "Free Pascal Team",
      "language": "English"
    },
    {
      "title": "Free Pascal Reference Guide (PDF)",
      "url": "https://downloads.freepascal.org/fpc/docs-pdf/ref.pdf",
      "kind": "pdf",
      "source": "Free Pascal Team",
      "language": "English"
    },
    {
      "title": "Free Pascal User's Guide (PDF)",
      "url": "https://downloads.freepascal.org/fpc/docs-pdf/user.pdf",
      "kind": "pdf",
      "source": "Free Pascal Team",
      "language": "English"
    }
  ],
  "Delphi": [
    {
      "title": "Object Pascal — Free Pascal Wiki",
      "url": "https://wiki.freepascal.org/Object_Pascal",
      "kind": "docs",
      "source": "Free Pascal Community",
      "language": "English"
    },
    {
      "title": "Object Pascal Handbook (author's book page)",
      "url": "https://www.marcocantu.com/objectpascalhandbook/",
      "kind": "book",
      "source": "Marco Cantu",
      "language": "English"
    },
    {
      "title": "Free Pascal Documentation",
      "url": "https://www.freepascal.org/docs.html",
      "kind": "docs",
      "source": "Free Pascal Team",
      "language": "English"
    }
  ],
  "Ada": [
    {
      "title": "Learn Ada — AdaCore",
      "url": "https://learn.adacore.com/",
      "kind": "docs",
      "source": "AdaCore",
      "language": "English"
    },
    {
      "title": "Ada Reference Manual (home)",
      "url": "http://www.ada-auth.org/arm.html",
      "kind": "docs",
      "source": "Ada Rapporteur Group",
      "language": "English"
    },
    {
      "title": "Ada Reference Manual, 2022 with Amendment 1 (PDF)",
      "url": "http://www.ada-auth.org/standards/22rm_w_amd1/RM-All.pdf",
      "kind": "pdf",
      "source": "Ada Rapporteur Group",
      "language": "English"
    }
  ],
  "Lisp": [
    {
      "title": "Common Lisp HyperSpec",
      "url": "https://www.lispworks.com/documentation/HyperSpec/Front/index.htm",
      "kind": "docs",
      "source": "LispWorks",
      "language": "English"
    },
    {
      "title": "Practical Common Lisp (free online book)",
      "url": "https://gigamonkeys.com/book/",
      "kind": "book",
      "source": "Peter Seibel",
      "language": "English"
    },
    {
      "title": "Common Lisp: A Gentle Introduction to Symbolic Computation (free PDF)",
      "url": "https://www.cs.cmu.edu/~dst/LispBook/book.pdf",
      "kind": "book",
      "source": "David S. Touretzky / Carnegie Mellon University",
      "language": "English"
    }
  ],
  "Scheme": [
    {
      "title": "Scheme.org",
      "url": "https://www.scheme.org/",
      "kind": "docs",
      "source": "Scheme Community",
      "language": "English"
    },
    {
      "title": "Revised7 Report on Scheme — R7RS Small (PDF)",
      "url": "https://small.r7rs.org/attachment/r7rs.pdf",
      "kind": "pdf",
      "source": "Scheme Language Steering Committee",
      "language": "English"
    },
    {
      "title": "Structure and Interpretation of Computer Programs (PDF)",
      "url": "https://web.mit.edu/6.001/6.037/sicp.pdf",
      "kind": "book",
      "source": "Abelson & Sussman / MIT",
      "language": "English"
    }
  ],
  "Prolog": [
    {
      "title": "SWI-Prolog Documentation",
      "url": "https://www.swi-prolog.org/pldoc/man?section=quickstart",
      "kind": "docs",
      "source": "SWI-Prolog Project",
      "language": "English"
    },
    {
      "title": "Learn Prolog Now! (free online book)",
      "url": "https://www.let.rug.nl/bos/lpn/",
      "kind": "book",
      "source": "Blackburn, Bos & Striegnitz",
      "language": "English"
    },
    {
      "title": "SWI-Prolog Reference Manual (PDF)",
      "url": "https://www.swi-prolog.org/download/stable/doc/SWI-Prolog-11.0.4.pdf",
      "kind": "pdf",
      "source": "SWI-Prolog Project",
      "language": "English"
    }
  ],
  "OCaml": [
    {
      "title": "OCaml Documentation",
      "url": "https://ocaml.org/docs",
      "kind": "docs",
      "source": "OCaml Project / Inria",
      "language": "English"
    },
    {
      "title": "The OCaml System Manual",
      "url": "https://ocaml.org/manual/",
      "kind": "docs",
      "source": "Inria",
      "language": "English"
    },
    {
      "title": "OCaml Reference Manual 5.3 (PDF)",
      "url": "https://ocaml.org/manual/5.3/ocaml-5.3-refman.pdf",
      "kind": "pdf",
      "source": "Inria",
      "language": "English"
    }
  ],
  "Apex": [
    {
      "title": "Apex Basics & Database — Salesforce Trailhead",
      "url": "https://trailhead.salesforce.com/content/learn/modules/apex_database",
      "kind": "docs",
      "source": "Salesforce Trailhead",
      "language": "English"
    },
    {
      "title": "Apex Code Overview — Salesforce Help",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=platform.code_about.htm&type=5",
      "kind": "docs",
      "source": "Salesforce",
      "language": "English"
    }
  ],
  "ABAP": [
    {
      "title": "ABAP Keyword Documentation",
      "url": "https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-us/index.htm",
      "kind": "docs",
      "source": "SAP",
      "language": "English"
    },
    {
      "title": "ABAP Cloud Documentation",
      "url": "https://help.sap.com/docs/abap-cloud/abap-keyword-documentation",
      "kind": "docs",
      "source": "SAP",
      "language": "English"
    },
    {
      "title": "ABAP Cheat Sheets (SAP Samples)",
      "url": "https://github.com/SAP-samples/abap-cheat-sheets",
      "kind": "docs",
      "source": "SAP Samples / GitHub",
      "language": "English"
    }
  ],
  "SAS": [
    {
      "title": "SAS Documentation",
      "url": "https://support.sas.com/en/documentation.html",
      "kind": "docs",
      "source": "SAS Institute",
      "language": "English"
    },
    {
      "title": "Base SAS Documentation",
      "url": "https://support.sas.com/documentation/onlinedoc/base/",
      "kind": "docs",
      "source": "SAS Institute",
      "language": "English"
    },
    {
      "title": "Base SAS Procedures Guide (PDF)",
      "url": "https://documentation.sas.com/api/collections/pgmsascdc/v_031/docsets/proc/content/proc.pdf?locale=en",
      "kind": "pdf",
      "source": "SAS Institute",
      "language": "English"
    }
  ],
  "Scratch": [
    {
      "title": "Scratch Ideas & Tutorials",
      "url": "https://scratch.mit.edu/ideas",
      "kind": "docs",
      "source": "MIT Media Lab / Scratch Foundation",
      "language": "English"
    },
    {
      "title": "Scratch Wiki",
      "url": "https://en.scratch-wiki.info/wiki/Scratch_Wiki_Home",
      "kind": "docs",
      "source": "Scratch Wiki Community",
      "language": "English"
    },
    {
      "title": "Learning Scratch (PDF)",
      "url": "https://el.media.mit.edu/logo-foundation/docs/LearningScratch.pdf",
      "kind": "pdf",
      "source": "MIT Media Lab",
      "language": "English"
    }
  ],
  "GraphQL": [
    {
      "title": "GraphQL Learn",
      "url": "https://graphql.org/learn/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English"
    },
    {
      "title": "GraphQL Specification",
      "url": "https://spec.graphql.org/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English"
    },
    {
      "title": "GraphQL Specification, October 2021 Edition",
      "url": "https://spec.graphql.org/October2021/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English"
    }
  ],
  "WebAssembly": [
    {
      "title": "WebAssembly Developer's Guide",
      "url": "https://webassembly.org/getting-started/developers-guide/",
      "kind": "docs",
      "source": "WebAssembly Community Group",
      "language": "English"
    },
    {
      "title": "WebAssembly Core Specification (PDF)",
      "url": "https://webassembly.github.io/spec/core/_download/WebAssembly.pdf",
      "kind": "pdf",
      "source": "WebAssembly Community Group",
      "language": "English"
    },
    {
      "title": "WebAssembly — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/WebAssembly",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    }
  ],
  "VHDL": [
    {
      "title": "GHDL Documentation",
      "url": "https://ghdl.github.io/ghdl/",
      "kind": "docs",
      "source": "GHDL Project",
      "language": "English"
    },
    {
      "title": "VHDL Tutorial: Learn by Example (UC Riverside)",
      "url": "http://esd.cs.ucr.edu/labs/tutorial/",
      "kind": "docs",
      "source": "University of California, Riverside",
      "language": "English"
    },
    {
      "title": "The VHDL Cookbook, Chapter 1 (PDF)",
      "url": "http://esd.cs.ucr.edu/vhdlcook/VHDL-Cookbook-1.pdf",
      "kind": "pdf",
      "source": "Peter J. Ashenden / UC Riverside",
      "language": "English"
    }
  ],
  "Verilog": [
    {
      "title": "Verilog Tutorial — ChipVerify",
      "url": "https://www.chipverify.com/verilog/verilog-tutorial",
      "kind": "docs",
      "source": "ChipVerify",
      "language": "English"
    },
    {
      "title": "Icarus Verilog Documentation",
      "url": "https://steveicarus.github.io/iverilog/",
      "kind": "docs",
      "source": "Icarus Verilog Project",
      "language": "English"
    },
    {
      "title": "EE 382N Verilog Manual (UT Austin)",
      "url": "https://users.ece.utexas.edu/~patt/24s.382N/tools/verilog_manual.html",
      "kind": "docs",
      "source": "University of Texas at Austin",
      "language": "English"
    }
  ],
  "CUDA": [
    {
      "title": "CUDA Toolkit Documentation",
      "url": "https://docs.nvidia.com/cuda/",
      "kind": "docs",
      "source": "NVIDIA",
      "language": "English"
    },
    {
      "title": "CUDA C++ Programming Guide (PDF)",
      "url": "https://docs.nvidia.com/cuda/pdf/CUDA_C_Programming_Guide.pdf",
      "kind": "pdf",
      "source": "NVIDIA",
      "language": "English"
    },
    {
      "title": "CUDA C++ Best Practices Guide",
      "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html",
      "kind": "docs",
      "source": "NVIDIA",
      "language": "English"
    }
  ],
  "Tcl": [
    {
      "title": "Tcl/Tk Documentation",
      "url": "https://www.tcl-lang.org/doc/",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English"
    },
    {
      "title": "Tcl Tutorial",
      "url": "https://www.tcl-lang.org/man/tcl8.6/tutorial/tcltutorial.html",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English"
    },
    {
      "title": "Tcl 8.6 Command Reference",
      "url": "https://www.tcl-lang.org/man/tcl8.6/TclCmd/contents.htm",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English"
    }
  ],
  "Awk": [
    {
      "title": "Awk — POSIX Utility Reference (The Open Group)",
      "url": "https://pubs.opengroup.org/onlinepubs/9699919799/utilities/awk.html",
      "kind": "docs",
      "source": "The Open Group",
      "language": "English"
    },
    {
      "title": "Awk Tutorial — Grymoire",
      "url": "https://www.grymoire.com/Unix/Awk.html",
      "kind": "docs",
      "source": "Bruce Barnett / Grymoire",
      "language": "English"
    },
    {
      "title": "awk(1p) Manual Page",
      "url": "https://man7.org/linux/man-pages/man1/awk.1p.html",
      "kind": "docs",
      "source": "man7.org / Linux man-pages",
      "language": "English"
    }
  ],
  "Regular Expressions": [
    {
      "title": "Regular Expressions — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English"
    },
    {
      "title": "PCRE2 Syntax Documentation",
      "url": "https://www.pcre.org/current/doc/html/pcre2syntax.html",
      "kind": "docs",
      "source": "PCRE2 Project",
      "language": "English"
    },
    {
      "title": "Regular Expressions Tutorial",
      "url": "https://www.regular-expressions.info/tutorial.html",
      "kind": "docs",
      "source": "Jan Goyvaerts / Regular-Expressions.info",
      "language": "English"
    }
  ],
  "React": [
    {
      "title": "React — Learn React",
      "url": "https://react.dev/learn",
      "kind": "docs",
      "source": "React (Meta)",
      "language": "English"
    },
    {
      "title": "React API Reference",
      "url": "https://react.dev/reference/react",
      "kind": "docs",
      "source": "React (Meta)",
      "language": "English"
    },
    {
      "title": "React Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/react-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Next.js": [
    {
      "title": "Next.js Documentation",
      "url": "https://nextjs.org/docs",
      "kind": "docs",
      "source": "Vercel",
      "language": "English"
    },
    {
      "title": "Learn Next.js (official course)",
      "url": "https://nextjs.org/learn",
      "kind": "docs",
      "source": "Vercel",
      "language": "English"
    },
    {
      "title": "Next.js App Router Guide",
      "url": "https://nextjs.org/docs/app",
      "kind": "docs",
      "source": "Vercel",
      "language": "English"
    }
  ],
  "Angular": [
    {
      "title": "Angular Documentation",
      "url": "https://angular.dev/",
      "kind": "docs",
      "source": "Google / Angular",
      "language": "English"
    },
    {
      "title": "Learn Angular (official tutorial)",
      "url": "https://angular.dev/tutorials/learn-angular",
      "kind": "docs",
      "source": "Google / Angular",
      "language": "English"
    },
    {
      "title": "Angular Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/angular-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Vue.js": [
    {
      "title": "Vue.js Guide",
      "url": "https://vuejs.org/guide/introduction.html",
      "kind": "docs",
      "source": "Vue.js",
      "language": "English"
    },
    {
      "title": "Vue.js Tutorial",
      "url": "https://vuejs.org/tutorial/",
      "kind": "docs",
      "source": "Vue.js",
      "language": "English"
    },
    {
      "title": "Vue 3 Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/vue3-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Nuxt": [
    {
      "title": "Nuxt Documentation",
      "url": "https://nuxt.com/docs",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English"
    },
    {
      "title": "Nuxt — Get Started / Introduction",
      "url": "https://nuxt.com/docs/getting-started/introduction",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English"
    },
    {
      "title": "Nuxt Examples",
      "url": "https://nuxt.com/docs/examples/hello-world",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English"
    }
  ],
  "Svelte": [
    {
      "title": "Svelte Documentation",
      "url": "https://svelte.dev/docs/svelte/overview",
      "kind": "docs",
      "source": "Svelte",
      "language": "English"
    },
    {
      "title": "Svelte Tutorial",
      "url": "https://svelte.dev/tutorial/svelte/welcome-to-svelte",
      "kind": "docs",
      "source": "Svelte",
      "language": "English"
    },
    {
      "title": "Svelte Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/svelte-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Node.js": [
    {
      "title": "Node.js — Learn",
      "url": "https://nodejs.org/en/learn",
      "kind": "docs",
      "source": "Node.js / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "Node.js API Documentation",
      "url": "https://nodejs.org/docs/latest/api/",
      "kind": "docs",
      "source": "Node.js / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "Node.js Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/nodejs",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Express.js": [
    {
      "title": "Express — Getting Started",
      "url": "https://expressjs.com/en/starter/installing.html",
      "kind": "docs",
      "source": "Express / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "Express Guide — Routing",
      "url": "https://expressjs.com/en/guide/routing.html",
      "kind": "docs",
      "source": "Express / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "MDN — Express/Node introduction",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English"
    }
  ],
  "Django": [
    {
      "title": "Django Documentation",
      "url": "https://docs.djangoproject.com/en/stable/",
      "kind": "docs",
      "source": "Django Software Foundation",
      "language": "English"
    },
    {
      "title": "Django Tutorial — Writing your first Django app",
      "url": "https://docs.djangoproject.com/en/stable/intro/tutorial01/",
      "kind": "docs",
      "source": "Django Software Foundation",
      "language": "English"
    },
    {
      "title": "Django Documentation (official PDF, via Read the Docs)",
      "url": "https://django.readthedocs.io/_/downloads/en/stable/pdf/",
      "kind": "pdf",
      "source": "Django / Read the Docs",
      "language": "English"
    }
  ],
  "Flask": [
    {
      "title": "Flask Documentation",
      "url": "https://flask.palletsprojects.com/en/stable/",
      "kind": "docs",
      "source": "Pallets",
      "language": "English"
    },
    {
      "title": "Flask Quickstart",
      "url": "https://flask.palletsprojects.com/en/stable/quickstart/",
      "kind": "docs",
      "source": "Pallets",
      "language": "English"
    },
    {
      "title": "Explore Flask (free book, PDF via Read the Docs)",
      "url": "https://media.readthedocs.org/pdf/exploreflask/latest/exploreflask.pdf",
      "kind": "pdf",
      "source": "Explore Flask / Read the Docs",
      "language": "English"
    }
  ],
  "FastAPI": [
    {
      "title": "FastAPI Documentation",
      "url": "https://fastapi.tiangolo.com/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English"
    },
    {
      "title": "FastAPI Tutorial — User Guide",
      "url": "https://fastapi.tiangolo.com/tutorial/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English"
    },
    {
      "title": "FastAPI — Learn / Resources",
      "url": "https://fastapi.tiangolo.com/learn/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English"
    }
  ],
  "Laravel": [
    {
      "title": "Laravel Documentation",
      "url": "https://laravel.com/docs",
      "kind": "docs",
      "source": "Laravel",
      "language": "English"
    },
    {
      "title": "Laravel Bootcamp (official)",
      "url": "https://bootcamp.laravel.com/",
      "kind": "docs",
      "source": "Laravel",
      "language": "English"
    },
    {
      "title": "Laravel Documentation — Routing",
      "url": "https://laravel.com/docs/routing",
      "kind": "docs",
      "source": "Laravel",
      "language": "English"
    }
  ],
  "Spring Boot": [
    {
      "title": "Spring Boot Reference Documentation",
      "url": "https://docs.spring.io/spring-boot/index.html",
      "kind": "docs",
      "source": "Spring / Broadcom",
      "language": "English"
    },
    {
      "title": "Spring Guide — Building an Application with Spring Boot",
      "url": "https://spring.io/guides/gs/spring-boot",
      "kind": "docs",
      "source": "Spring / Broadcom",
      "language": "English"
    },
    {
      "title": "Spring Boot Reference Documentation 2.4.6 (official PDF; older version)",
      "url": "https://docs.spring.io/spring-boot/docs/2.4.6/reference/pdf/spring-boot-reference.pdf",
      "kind": "pdf",
      "source": "Spring",
      "language": "English"
    }
  ],
  "ASP.NET Core": [
    {
      "title": "ASP.NET Core Documentation",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": ".NET Application Architecture Guides (free ebooks)",
      "url": "https://dotnet.microsoft.com/en-us/learn/dotnet/architecture-guides",
      "kind": "docs",
      "source": "Microsoft",
      "language": "English"
    },
    {
      "title": "ASP.NET Core Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/asp-net-core-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Ruby on Rails": [
    {
      "title": "Ruby on Rails Guides",
      "url": "https://guides.rubyonrails.org/",
      "kind": "docs",
      "source": "Ruby on Rails",
      "language": "English"
    },
    {
      "title": "Getting Started with Rails",
      "url": "https://guides.rubyonrails.org/getting_started.html",
      "kind": "docs",
      "source": "Ruby on Rails",
      "language": "English"
    },
    {
      "title": "Ruby on Rails Tutorial (free online book)",
      "url": "https://www.railstutorial.org/book",
      "kind": "book",
      "source": "Michael Hartl / Learn Enough",
      "language": "English"
    }
  ],
  "WordPress": [
    {
      "title": "WordPress Documentation",
      "url": "https://wordpress.org/documentation/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English"
    },
    {
      "title": "WordPress Developer Resources",
      "url": "https://developer.wordpress.org/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English"
    },
    {
      "title": "Learn WordPress (official courses)",
      "url": "https://learn.wordpress.org/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English"
    }
  ],
  "Shopify": [
    {
      "title": "Shopify Developer Documentation",
      "url": "https://shopify.dev/docs",
      "kind": "docs",
      "source": "Shopify",
      "language": "English"
    },
    {
      "title": "Shopify — Build Apps Documentation",
      "url": "https://shopify.dev/docs/apps/build",
      "kind": "docs",
      "source": "Shopify",
      "language": "English"
    },
    {
      "title": "Shopify Academy",
      "url": "https://www.shopify.com/academy",
      "kind": "docs",
      "source": "Shopify",
      "language": "English"
    }
  ],
  "Tailwind CSS": [
    {
      "title": "Tailwind CSS Documentation",
      "url": "https://tailwindcss.com/docs",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English"
    },
    {
      "title": "Tailwind CSS — Installation",
      "url": "https://tailwindcss.com/docs/installation",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English"
    },
    {
      "title": "Tailwind CSS — Utility-First Fundamentals",
      "url": "https://tailwindcss.com/docs/styling-with-utility-classes",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English"
    }
  ],
  "Bootstrap": [
    {
      "title": "Bootstrap Documentation",
      "url": "https://getbootstrap.com/docs/5.3/getting-started/introduction/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English"
    },
    {
      "title": "Bootstrap Examples",
      "url": "https://getbootstrap.com/docs/5.3/examples/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English"
    },
    {
      "title": "Bootstrap — Layout / Grid System",
      "url": "https://getbootstrap.com/docs/5.3/layout/grid/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English"
    }
  ],
  "jQuery": [
    {
      "title": "jQuery API Documentation",
      "url": "https://api.jquery.com/",
      "kind": "docs",
      "source": "jQuery / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "jQuery Learning Center",
      "url": "https://learn.jquery.com/",
      "kind": "docs",
      "source": "jQuery / OpenJS Foundation",
      "language": "English"
    },
    {
      "title": "jQuery Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/jquery",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Redux": [
    {
      "title": "Redux Documentation",
      "url": "https://redux.js.org/",
      "kind": "docs",
      "source": "Redux",
      "language": "English"
    },
    {
      "title": "Redux Essentials Tutorial",
      "url": "https://redux.js.org/tutorials/essentials/part-1-overview-concepts",
      "kind": "docs",
      "source": "Redux",
      "language": "English"
    },
    {
      "title": "Redux Toolkit Documentation",
      "url": "https://redux-toolkit.js.org/",
      "kind": "docs",
      "source": "Redux",
      "language": "English"
    }
  ],
  "REST API": [
    {
      "title": "MDN — REST (Glossary)",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/REST",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English"
    },
    {
      "title": "Microsoft — Web API Design Best Practices",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Architectural Styles and the Design of Network-based Software Architectures (Fielding dissertation, PDF)",
      "url": "https://www.ics.uci.edu/~fielding/pubs/dissertation/fielding_dissertation.pdf",
      "kind": "pdf",
      "source": "Roy T. Fielding / UC Irvine",
      "language": "English"
    }
  ],
  "Progressive Web Apps": [
    {
      "title": "web.dev — Learn PWA",
      "url": "https://web.dev/learn/pwa",
      "kind": "docs",
      "source": "Google (web.dev)",
      "language": "English"
    },
    {
      "title": "MDN — Progressive Web Apps",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English"
    },
    {
      "title": "web.dev — Progressive Web Apps",
      "url": "https://web.dev/explore/progressive-web-apps",
      "kind": "docs",
      "source": "Google (web.dev)",
      "language": "English"
    }
  ],
  "Flutter": [
    {
      "title": "Flutter Documentation",
      "url": "https://docs.flutter.dev/",
      "kind": "docs",
      "source": "Google / Flutter",
      "language": "English"
    },
    {
      "title": "Flutter — Learn Flutter",
      "url": "https://docs.flutter.dev/get-started/learn-flutter",
      "kind": "docs",
      "source": "Google / Flutter",
      "language": "English"
    },
    {
      "title": "Flutter Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/flutter-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "React Native": [
    {
      "title": "React Native — Get Started",
      "url": "https://reactnative.dev/docs/getting-started",
      "kind": "docs",
      "source": "Meta / React Native",
      "language": "English"
    },
    {
      "title": "React Native — Components and APIs",
      "url": "https://reactnative.dev/docs/components-and-apis",
      "kind": "docs",
      "source": "Meta / React Native",
      "language": "English"
    },
    {
      "title": "Expo Documentation",
      "url": "https://docs.expo.dev/",
      "kind": "docs",
      "source": "Expo",
      "language": "English"
    }
  ],
  "Android Development": [
    {
      "title": "Android Developers — Guide",
      "url": "https://developer.android.com/guide",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English"
    },
    {
      "title": "Android Developers — Courses",
      "url": "https://developer.android.com/courses",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English"
    },
    {
      "title": "Android Programming Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/android",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "iOS Development": [
    {
      "title": "Apple Developer Documentation",
      "url": "https://developer.apple.com/documentation/",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "Apple — Learn to Develop Apps",
      "url": "https://developer.apple.com/learn/",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "The Swift Programming Language (official book, online)",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "book",
      "source": "Swift.org / Apple",
      "language": "English"
    },
    {
      "title": "iOS Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/ios-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Kotlin Multiplatform": [
    {
      "title": "Kotlin Multiplatform Documentation",
      "url": "https://kotlinlang.org/docs/multiplatform.html",
      "kind": "docs",
      "source": "Kotlin / JetBrains",
      "language": "English"
    },
    {
      "title": "Kotlin Multiplatform — Get Started",
      "url": "https://kotlinlang.org/docs/multiplatform-get-started.html",
      "kind": "docs",
      "source": "Kotlin / JetBrains",
      "language": "English"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English"
    }
  ],
  "SwiftUI": [
    {
      "title": "SwiftUI Documentation",
      "url": "https://developer.apple.com/documentation/swiftui",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "Apple — Introducing SwiftUI Tutorial",
      "url": "https://developer.apple.com/tutorials/swiftui",
      "kind": "docs",
      "source": "Apple",
      "language": "English"
    },
    {
      "title": "The Swift Programming Language (official book, online)",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "book",
      "source": "Swift.org / Apple",
      "language": "English"
    }
  ],
  "Jetpack Compose": [
    {
      "title": "Jetpack Compose Documentation",
      "url": "https://developer.android.com/develop/ui/compose/documentation",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English"
    },
    {
      "title": "Jetpack Compose Course",
      "url": "https://developer.android.com/courses/jetpack-compose/course",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English"
    }
  ],
  "Ionic": [
    {
      "title": "Ionic Framework Documentation",
      "url": "https://ionicframework.com/docs",
      "kind": "docs",
      "source": "Ionic",
      "language": "English"
    },
    {
      "title": "Capacitor Documentation",
      "url": "https://capacitorjs.com/docs",
      "kind": "docs",
      "source": "Ionic / Capacitor",
      "language": "English"
    },
    {
      "title": "Ionic Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/ionic-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Artificial Intelligence": [
    {
      "title": "Artificial Intelligence: Foundations of Computational Agents, 3rd ed. (free online book)",
      "url": "https://artint.info/",
      "kind": "book",
      "source": "Poole & Mackworth (authors)",
      "language": "English"
    },
    {
      "title": "MIT OpenCourseWare — Artificial Intelligence (6.034)",
      "url": "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
      "kind": "docs",
      "source": "MIT OpenCourseWare",
      "language": "English"
    },
    {
      "title": "The Quest for Artificial Intelligence (Nilsson, free PDF)",
      "url": "https://ai.stanford.edu/~nilsson/QAI/qai.pdf",
      "kind": "pdf",
      "source": "Nils J. Nilsson / Stanford",
      "language": "English"
    }
  ],
  "Machine Learning": [
    {
      "title": "Google — Machine Learning Crash Course",
      "url": "https://developers.google.com/machine-learning/crash-course",
      "kind": "docs",
      "source": "Google",
      "language": "English"
    },
    {
      "title": "An Introduction to Statistical Learning (ISLR, free author PDF)",
      "url": "https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf",
      "kind": "pdf",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English"
    },
    {
      "title": "An Introduction to Statistical Learning — book site / PDF downloads",
      "url": "https://www.statlearning.com/",
      "kind": "book",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English"
    }
  ],
  "Deep Learning": [
    {
      "title": "Dive into Deep Learning (free online book)",
      "url": "https://d2l.ai/",
      "kind": "book",
      "source": "Zhang, Lipton, Li & Smola (authors)",
      "language": "English"
    },
    {
      "title": "Dive into Deep Learning (free PDF)",
      "url": "https://d2l.ai/d2l-en.pdf",
      "kind": "pdf",
      "source": "Zhang, Lipton, Li & Smola (authors)",
      "language": "English"
    },
    {
      "title": "Deep Learning (Goodfellow, Bengio & Courville — free online book)",
      "url": "https://www.deeplearningbook.org/",
      "kind": "book",
      "source": "MIT Press / authors",
      "language": "English"
    }
  ],
  "Data Science": [
    {
      "title": "Python Data Science Handbook (free online book)",
      "url": "https://jakevdp.github.io/PythonDataScienceHandbook/",
      "kind": "book",
      "source": "Jake VanderPlas (author)",
      "language": "English"
    },
    {
      "title": "R for Data Science, 2nd ed. (free online book)",
      "url": "https://r4ds.hadley.nz/",
      "kind": "book",
      "source": "Hadley Wickham et al. (authors)",
      "language": "English"
    },
    {
      "title": "An Introduction to Statistical Learning (ISLR, free author PDF)",
      "url": "https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf",
      "kind": "pdf",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English"
    }
  ],
  "Data Analysis": [
    {
      "title": "Python for Data Analysis, 3rd ed. (free online book)",
      "url": "https://wesmckinney.com/book/",
      "kind": "book",
      "source": "Wes McKinney (author)",
      "language": "English"
    },
    {
      "title": "pandas User Guide",
      "url": "https://pandas.pydata.org/docs/user_guide/index.html",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English"
    },
    {
      "title": "Think Stats, 2nd ed. (free PDF)",
      "url": "https://greenteapress.com/thinkstats2/thinkstats2.pdf",
      "kind": "pdf",
      "source": "Allen B. Downey / Green Tea Press",
      "language": "English"
    }
  ],
  "TensorFlow": [
    {
      "title": "TensorFlow Guide",
      "url": "https://www.tensorflow.org/guide",
      "kind": "docs",
      "source": "Google / TensorFlow",
      "language": "English"
    },
    {
      "title": "TensorFlow Tutorials",
      "url": "https://www.tensorflow.org/tutorials",
      "kind": "docs",
      "source": "Google / TensorFlow",
      "language": "English"
    },
    {
      "title": "TensorFlow: A System for Large-Scale Machine Learning (OSDI paper, PDF via arXiv)",
      "url": "https://arxiv.org/pdf/1603.04467",
      "kind": "pdf",
      "source": "TensorFlow team / arXiv",
      "language": "English"
    }
  ],
  "PyTorch": [
    {
      "title": "PyTorch Documentation",
      "url": "https://pytorch.org/docs/stable/",
      "kind": "docs",
      "source": "PyTorch",
      "language": "English"
    },
    {
      "title": "PyTorch Tutorials",
      "url": "https://pytorch.org/tutorials/",
      "kind": "docs",
      "source": "PyTorch",
      "language": "English"
    },
    {
      "title": "PyTorch: An Imperative Style, High-Performance Deep Learning Library (paper, PDF via arXiv)",
      "url": "https://arxiv.org/pdf/1912.01703",
      "kind": "pdf",
      "source": "PyTorch team / arXiv",
      "language": "English"
    }
  ],
  "Pandas": [
    {
      "title": "pandas Documentation",
      "url": "https://pandas.pydata.org/docs/",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English"
    },
    {
      "title": "pandas — Getting Started",
      "url": "https://pandas.pydata.org/docs/getting_started/index.html",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English"
    },
    {
      "title": "pandas Cheat Sheet (official PDF)",
      "url": "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
      "kind": "pdf",
      "source": "pandas / PyData",
      "language": "English"
    }
  ],
  "NumPy": [
    {
      "title": "NumPy Documentation",
      "url": "https://numpy.org/doc/stable/",
      "kind": "docs",
      "source": "NumPy",
      "language": "English"
    },
    {
      "title": "NumPy — Learn",
      "url": "https://numpy.org/learn/",
      "kind": "docs",
      "source": "NumPy",
      "language": "English"
    },
    {
      "title": "NumPy User Guide (official PDF)",
      "url": "https://numpy.org/doc/stable/numpy-user.pdf",
      "kind": "pdf",
      "source": "NumPy",
      "language": "English"
    }
  ],
  "Scikit-learn": [
    {
      "title": "scikit-learn Documentation",
      "url": "https://scikit-learn.org/stable/",
      "kind": "docs",
      "source": "scikit-learn",
      "language": "English"
    },
    {
      "title": "scikit-learn — Getting Started",
      "url": "https://scikit-learn.org/stable/getting_started.html",
      "kind": "docs",
      "source": "scikit-learn",
      "language": "English"
    },
    {
      "title": "Scikit-learn: Machine Learning in Python (JMLR paper, PDF)",
      "url": "https://jmlr.org/papers/volume12/pedregosa11a/pedregosa11a.pdf",
      "kind": "pdf",
      "source": "Pedregosa et al. / JMLR",
      "language": "English"
    }
  ],
  "Power BI": [
    {
      "title": "Power BI Documentation",
      "url": "https://learn.microsoft.com/en-us/power-bi/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Microsoft Learn — Power BI Training",
      "url": "https://learn.microsoft.com/en-us/training/powerplatform/power-bi",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English"
    },
    {
      "title": "Power BI Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/power-bi-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English"
    }
  ],
  "Tableau": [
    {
      "title": "Tableau Desktop Help",
      "url": "https://help.tableau.com/current/pro/desktop/en-us/default.htm",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English"
    },
    {
      "title": "Tableau Public — How-To Videos",
      "url": "https://public.tableau.com/app/learn/how-to-videos",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English"
    },
    {
      "title": "Tableau Desktop Help — Dashboards",
      "url": "https://help.tableau.com/current/pro/desktop/en-us/dashboards.htm",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English"
    }
  ],
  "Microsoft Excel": [
    {
      "title": "Microsoft Excel Help & Learning",
      "url": "https://support.microsoft.com/en-us/excel",
      "kind": "docs",
      "source": "Microsoft Support",
      "language": "English"
    },
    {
      "title": "Excel — Charts and Sparklines, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Create-a-chart.pdf",
      "kind": "pdf",
      "source": "Microsoft",
      "language": "English"
    },
    {
      "title": "Excel — Using the IF Function, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Use-the-IF-function.pdf",
      "kind": "pdf",
      "source": "Microsoft",
      "language": "English"
    }
  ],
  "Big Data": [
    {
      "title": "Apache Hadoop Documentation",
      "url": "https://hadoop.apache.org/docs/stable/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English"
    },
    {
      "title": "Apache Spark Documentation",
      "url": "https://spark.apache.org/docs/latest/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English"
    },
    {
      "title": "Resilient Distributed Datasets (Spark, NSDI paper PDF)",
      "url": "https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final138.pdf",
      "kind": "pdf",
      "source": "Zaharia et al. / USENIX",
      "language": "English"
    },
    {
      "title": "Apache Kafka Documentation",
      "url": "https://kafka.apache.org/documentation/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English"
    }
  ],
  "Git": [
    {
      "title": "Git Reference Documentation",
      "url": "https://git-scm.com/docs",
      "kind": "docs",
      "source": "git-scm.com",
      "language": "English"
    },
    {
      "title": "Pro Git (2nd Edition) — online book",
      "url": "https://git-scm.com/book/en/v2",
      "kind": "book",
      "source": "git-scm.com",
      "language": "English"
    },
    {
      "title": "Pro Git (2nd Edition) — PDF",
      "url": "https://github.com/progit/progit2/releases/download/2.1.444/progit.pdf",
      "kind": "pdf",
      "source": "github.com/progit",
      "language": "English"
    }
  ],
  "GitHub": [
    {
      "title": "GitHub Docs",
      "url": "https://docs.github.com/en",
      "kind": "docs",
      "source": "docs.github.com",
      "language": "English"
    },
    {
      "title": "GitHub Skills",
      "url": "https://skills.github.com/",
      "kind": "docs",
      "source": "skills.github.com",
      "language": "English"
    },
    {
      "title": "GitHub Git Cheat Sheet (PDF)",
      "url": "https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf",
      "kind": "pdf",
      "source": "github.github.com",
      "language": "English"
    }
  ],
  "GitLab": [
    {
      "title": "GitLab Documentation",
      "url": "https://docs.gitlab.com/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English"
    },
    {
      "title": "GitLab CI/CD Documentation",
      "url": "https://docs.gitlab.com/ci/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English"
    },
    {
      "title": "Get Started with GitLab",
      "url": "https://docs.gitlab.com/user/get_started/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English"
    }
  ],
  "Docker": [
    {
      "title": "Docker Documentation",
      "url": "https://docs.docker.com/",
      "kind": "docs",
      "source": "docs.docker.com",
      "language": "English"
    },
    {
      "title": "Docker Get Started",
      "url": "https://docs.docker.com/get-started/",
      "kind": "docs",
      "source": "docs.docker.com",
      "language": "English"
    },
    {
      "title": "Docker CLI Cheat Sheet (PDF)",
      "url": "https://docs-labs.docker.com/get-started/docker_cheatsheet.pdf",
      "kind": "pdf",
      "source": "docs-labs.docker.com",
      "language": "English"
    }
  ],
  "Kubernetes": [
    {
      "title": "Kubernetes Documentation",
      "url": "https://kubernetes.io/docs/home/",
      "kind": "docs",
      "source": "kubernetes.io",
      "language": "English"
    },
    {
      "title": "Kubernetes Tutorials",
      "url": "https://kubernetes.io/docs/tutorials/",
      "kind": "docs",
      "source": "kubernetes.io",
      "language": "English"
    },
    {
      "title": "Introduction to Kubernetes RBAC (PDF)",
      "url": "https://www.cncf.io/wp-content/uploads/2020/08/2020_04_Introduction-to-Kubernetes-RBAC.pdf",
      "kind": "pdf",
      "source": "cncf.io",
      "language": "English"
    }
  ],
  "Linux": [
    {
      "title": "Linux Kernel Documentation",
      "url": "https://www.kernel.org/doc/html/latest/",
      "kind": "docs",
      "source": "kernel.org",
      "language": "English"
    },
    {
      "title": "Introduction to Linux (PDF)",
      "url": "https://tldp.org/LDP/intro-linux/intro-linux.pdf",
      "kind": "pdf",
      "source": "tldp.org",
      "language": "English"
    },
    {
      "title": "The Linux Command Line (book)",
      "url": "https://linuxcommand.org/tlcl.php",
      "kind": "book",
      "source": "linuxcommand.org",
      "language": "English"
    },
    {
      "title": "Ubuntu Tutorials",
      "url": "https://ubuntu.com/tutorials",
      "kind": "docs",
      "source": "ubuntu.com",
      "language": "English"
    }
  ],
  "AWS": [
    {
      "title": "AWS Documentation",
      "url": "https://docs.aws.amazon.com/",
      "kind": "docs",
      "source": "docs.aws.amazon.com",
      "language": "English"
    },
    {
      "title": "AWS Training and Certification",
      "url": "https://aws.amazon.com/training/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English"
    },
    {
      "title": "Overview of Amazon Web Services (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English"
    }
  ],
  "Microsoft Azure": [
    {
      "title": "Microsoft Azure Documentation",
      "url": "https://learn.microsoft.com/en-us/azure/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English"
    },
    {
      "title": "Microsoft Learn — Azure Training",
      "url": "https://learn.microsoft.com/en-us/training/azure/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English"
    },
    {
      "title": "The Developer's Guide to Microsoft Azure (PDF)",
      "url": "https://download.microsoft.com/download/2/c/f/2cf7401a-b9d7-4828-917d-199e0896bfe5/azure_developer_guide_ebook.pdf",
      "kind": "pdf",
      "source": "download.microsoft.com",
      "language": "English"
    }
  ],
  "Google Cloud": [
    {
      "title": "Google Cloud Documentation",
      "url": "https://cloud.google.com/docs",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English"
    },
    {
      "title": "Google Cloud Training",
      "url": "https://cloud.google.com/training",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English"
    },
    {
      "title": "Google Cloud Architecture Framework",
      "url": "https://cloud.google.com/architecture/framework",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English"
    }
  ],
  "Firebase": [
    {
      "title": "Firebase Documentation",
      "url": "https://firebase.google.com/docs",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English"
    },
    {
      "title": "Firebase Guides",
      "url": "https://firebase.google.com/docs/guides",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English"
    },
    {
      "title": "Add Firebase to Your Web App",
      "url": "https://firebase.google.com/docs/web/setup",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English"
    }
  ],
  "MySQL": [
    {
      "title": "MySQL Documentation",
      "url": "https://dev.mysql.com/doc/",
      "kind": "docs",
      "source": "dev.mysql.com",
      "language": "English"
    },
    {
      "title": "MySQL 8.4 Reference Manual (PDF)",
      "url": "https://downloads.mysql.com/docs/refman-8.4-en.pdf",
      "kind": "pdf",
      "source": "downloads.mysql.com",
      "language": "English"
    },
    {
      "title": "MySQL 8.4 Reference Manual (Oracle Docs)",
      "url": "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/",
      "kind": "docs",
      "source": "docs.oracle.com",
      "language": "English"
    }
  ],
  "PostgreSQL": [
    {
      "title": "PostgreSQL Documentation (current)",
      "url": "https://www.postgresql.org/docs/current/",
      "kind": "docs",
      "source": "postgresql.org",
      "language": "English"
    },
    {
      "title": "PostgreSQL 17 Documentation (PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/17/postgresql-17-A4.pdf",
      "kind": "pdf",
      "source": "postgresql.org",
      "language": "English"
    }
  ],
  "MongoDB": [
    {
      "title": "MongoDB Documentation",
      "url": "https://www.mongodb.com/docs/",
      "kind": "docs",
      "source": "mongodb.com",
      "language": "English"
    },
    {
      "title": "MongoDB University",
      "url": "https://learn.mongodb.com/",
      "kind": "docs",
      "source": "learn.mongodb.com",
      "language": "English"
    },
    {
      "title": "MongoDB Document Schema Design Cheat Sheet (PDF)",
      "url": "https://webassets.mongodb.com/mongodb_document_schema.pdf",
      "kind": "pdf",
      "source": "webassets.mongodb.com",
      "language": "English"
    }
  ],
  "Redis": [
    {
      "title": "Redis Documentation",
      "url": "https://redis.io/docs/latest/",
      "kind": "docs",
      "source": "redis.io",
      "language": "English"
    },
    {
      "title": "Redis Developer Hub",
      "url": "https://redis.io/learn/",
      "kind": "docs",
      "source": "redis.io",
      "language": "English"
    },
    {
      "title": "Transforming Traditional Caching for Real-Time Apps (PDF)",
      "url": "https://redis.io/resources/Redis_ePub_Guide_CacheModernization_260226.pdf",
      "kind": "pdf",
      "source": "redis.io",
      "language": "English"
    }
  ],
  "SQLite": [
    {
      "title": "SQLite Documentation",
      "url": "https://www.sqlite.org/docs.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English"
    },
    {
      "title": "SQL As Understood By SQLite",
      "url": "https://www.sqlite.org/lang.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English"
    },
    {
      "title": "SQLite Command Line Shell",
      "url": "https://www.sqlite.org/cli.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English"
    }
  ],
  "Oracle Database": [
    {
      "title": "Oracle Database Documentation",
      "url": "https://docs.oracle.com/en/database/oracle/oracle-database/",
      "kind": "docs",
      "source": "docs.oracle.com",
      "language": "English"
    },
    {
      "title": "Oracle Database Concepts (PDF)",
      "url": "https://docs.oracle.com/cd/F32587_01/cncpt/database-concepts.pdf",
      "kind": "pdf",
      "source": "docs.oracle.com",
      "language": "English"
    }
  ],
  "SQL Server": [
    {
      "title": "SQL Server Documentation",
      "url": "https://learn.microsoft.com/en-us/sql/sql-server/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English"
    },
    {
      "title": "SQL Documentation (Microsoft Learn)",
      "url": "https://learn.microsoft.com/en-us/sql/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English"
    },
    {
      "title": "Drive Business Continuity with SQL Server (PDF)",
      "url": "https://info.microsoft.com/rs/157-GQE-382/images/EN-CNTNT-eBook-drive-business-continuity-with-SQL-Server.pdf",
      "kind": "pdf",
      "source": "info.microsoft.com",
      "language": "English"
    }
  ],
  "MariaDB": [
    {
      "title": "MariaDB Documentation",
      "url": "https://mariadb.com/docs/",
      "kind": "docs",
      "source": "mariadb.com",
      "language": "English"
    },
    {
      "title": "MariaDB Knowledge Base",
      "url": "https://mariadb.com/kb/en/",
      "kind": "docs",
      "source": "mariadb.com",
      "language": "English"
    },
    {
      "title": "MariaDB.org Documentation",
      "url": "https://mariadb.org/documentation/",
      "kind": "docs",
      "source": "mariadb.org",
      "language": "English"
    }
  ],
  "Supabase": [
    {
      "title": "Supabase Documentation",
      "url": "https://supabase.com/docs",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English"
    },
    {
      "title": "Supabase Getting Started",
      "url": "https://supabase.com/docs/guides/getting-started",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English"
    },
    {
      "title": "Supabase Database Overview",
      "url": "https://supabase.com/docs/guides/database/overview",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English"
    }
  ],
  "Vercel": [
    {
      "title": "Vercel Documentation",
      "url": "https://vercel.com/docs",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English"
    },
    {
      "title": "Getting Started with Vercel",
      "url": "https://vercel.com/docs/getting-started-with-vercel",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English"
    },
    {
      "title": "Vercel Frameworks Documentation",
      "url": "https://vercel.com/docs/frameworks",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English"
    }
  ],
  "Netlify": [
    {
      "title": "Netlify Documentation",
      "url": "https://docs.netlify.com/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English"
    },
    {
      "title": "Netlify Get Started",
      "url": "https://docs.netlify.com/get-started/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English"
    },
    {
      "title": "Netlify Frameworks Documentation",
      "url": "https://docs.netlify.com/frameworks/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English"
    }
  ],
  "Jenkins": [
    {
      "title": "Jenkins Documentation",
      "url": "https://www.jenkins.io/doc/",
      "kind": "docs",
      "source": "jenkins.io",
      "language": "English"
    },
    {
      "title": "Jenkins User Handbook",
      "url": "https://www.jenkins.io/doc/book/",
      "kind": "book",
      "source": "jenkins.io",
      "language": "English"
    },
    {
      "title": "Jenkins Tutorials",
      "url": "https://www.jenkins.io/doc/tutorials/",
      "kind": "docs",
      "source": "jenkins.io",
      "language": "English"
    }
  ],
  "Terraform": [
    {
      "title": "Terraform Documentation",
      "url": "https://developer.hashicorp.com/terraform/docs",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English"
    },
    {
      "title": "Terraform Tutorials",
      "url": "https://developer.hashicorp.com/terraform/tutorials",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English"
    },
    {
      "title": "Terraform CLI Documentation",
      "url": "https://developer.hashicorp.com/terraform/cli",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English"
    }
  ],
  "Postman": [
    {
      "title": "Postman Learning Center",
      "url": "https://learning.postman.com/docs/introduction/overview/",
      "kind": "docs",
      "source": "learning.postman.com",
      "language": "English"
    },
    {
      "title": "Postman Quick Start",
      "url": "https://learning.postman.com/docs/getting-started/first-steps/sending-the-first-request/",
      "kind": "docs",
      "source": "learning.postman.com",
      "language": "English"
    },
    {
      "title": "Postman API Testing",
      "url": "https://www.postman.com/api-platform/api-testing/",
      "kind": "docs",
      "source": "postman.com",
      "language": "English"
    }
  ],
  "UI/UX Design": [
    {
      "title": "Nielsen Norman Group Articles",
      "url": "https://www.nngroup.com/articles/",
      "kind": "docs",
      "source": "nngroup.com",
      "language": "English"
    },
    {
      "title": "Apple Human Interface Guidelines",
      "url": "https://developer.apple.com/design/human-interface-guidelines",
      "kind": "docs",
      "source": "developer.apple.com",
      "language": "English"
    },
    {
      "title": "Interaction Design Foundation Literature",
      "url": "https://www.interaction-design.org/literature",
      "kind": "docs",
      "source": "interaction-design.org",
      "language": "English"
    }
  ],
  "Figma": [
    {
      "title": "Figma Help Center",
      "url": "https://help.figma.com/hc/en-us",
      "kind": "docs",
      "source": "help.figma.com",
      "language": "English"
    },
    {
      "title": "Figma Resource Library",
      "url": "https://www.figma.com/resource-library/",
      "kind": "docs",
      "source": "figma.com",
      "language": "English"
    },
    {
      "title": "Figma Design Basics",
      "url": "https://www.figma.com/resource-library/design-basics/",
      "kind": "docs",
      "source": "figma.com",
      "language": "English"
    }
  ],
  "Adobe Photoshop": [
    {
      "title": "Photoshop User Guide",
      "url": "https://helpx.adobe.com/photoshop/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English"
    },
    {
      "title": "Learn Photoshop (Adobe)",
      "url": "https://www.adobe.com/learn/photoshop",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    },
    {
      "title": "How to Use Photoshop for Beginners (Adobe)",
      "url": "https://www.adobe.com/products/photoshop/how-to-use.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    }
  ],
  "Adobe Illustrator": [
    {
      "title": "Illustrator User Guide",
      "url": "https://helpx.adobe.com/illustrator/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English"
    },
    {
      "title": "Learn Illustrator (Adobe)",
      "url": "https://www.adobe.com/learn/illustrator",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    },
    {
      "title": "Adobe Illustrator Product Page",
      "url": "https://www.adobe.com/products/illustrator.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    }
  ],
  "Graphic Design": [
    {
      "title": "Adobe Design Discover",
      "url": "https://www.adobe.com/creativecloud/design/discover.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    },
    {
      "title": "Adobe Creative Cloud Design",
      "url": "https://www.adobe.com/creativecloud/design.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    },
    {
      "title": "Interaction Design Foundation Courses",
      "url": "https://www.interaction-design.org/courses",
      "kind": "docs",
      "source": "interaction-design.org",
      "language": "English"
    }
  ],
  "Software Engineering": [
    {
      "title": "Software Engineering at Google (free online book)",
      "url": "https://abseil.io/resources/swe-book",
      "kind": "book",
      "source": "abseil.io",
      "language": "English"
    },
    {
      "title": "Software Engineering at Google — Table of Contents",
      "url": "https://abseil.io/resources/swe-book/html/toc.html",
      "kind": "book",
      "source": "abseil.io",
      "language": "English"
    },
    {
      "title": "Google Engineering Practices Documentation",
      "url": "https://google.github.io/eng-practices/",
      "kind": "docs",
      "source": "google.github.io",
      "language": "English"
    }
  ],
  "IoT": [
    {
      "title": "Arduino Documentation",
      "url": "https://docs.arduino.cc/",
      "kind": "docs",
      "source": "docs.arduino.cc",
      "language": "English"
    },
    {
      "title": "ESP-IDF Programming Guide (Espressif)",
      "url": "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/",
      "kind": "docs",
      "source": "docs.espressif.com",
      "language": "English"
    },
    {
      "title": "Raspberry Pi Pico Datasheet (PDF)",
      "url": "https://datasheets.raspberrypi.com/pico/pico-datasheet.pdf",
      "kind": "pdf",
      "source": "datasheets.raspberrypi.com",
      "language": "English"
    }
  ],
  "Cyber Security": [
    {
      "title": "OWASP Application Security Verification Standard 4.0.3 (PDF)",
      "url": "https://github.com/OWASP/ASVS/raw/master/4.0/OWASP%20Application%20Security%20Verification%20Standard%204.0.3-en.pdf",
      "kind": "pdf",
      "source": "github.com/OWASP",
      "language": "English"
    },
    {
      "title": "NIST Cybersecurity Framework",
      "url": "https://www.nist.gov/cyberframework",
      "kind": "docs",
      "source": "nist.gov",
      "language": "English"
    },
    {
      "title": "OWASP Top 10",
      "url": "https://owasp.org/www-project-top-ten/",
      "kind": "docs",
      "source": "owasp.org",
      "language": "English"
    },
    {
      "title": "CISA Cybersecurity Best Practices",
      "url": "https://www.cisa.gov/cybersecurity",
      "kind": "docs",
      "source": "cisa.gov",
      "language": "English"
    }
  ],
  "Ethical Hacking": [
    {
      "title": "OWASP Web Security Testing Guide v4.2 (PDF)",
      "url": "https://github.com/OWASP/wstg/releases/download/v4.2/wstg-v4.2.pdf",
      "kind": "pdf",
      "source": "github.com/OWASP",
      "language": "English"
    },
    {
      "title": "Kali Linux Documentation",
      "url": "https://www.kali.org/docs/",
      "kind": "docs",
      "source": "kali.org",
      "language": "English"
    },
    {
      "title": "OWASP Web Security Testing Guide (project)",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "docs",
      "source": "owasp.org",
      "language": "English"
    }
  ],
  "Blockchain": [
    {
      "title": "Bitcoin: A Peer-to-Peer Electronic Cash System (PDF)",
      "url": "https://bitcoin.org/bitcoin.pdf",
      "kind": "pdf",
      "source": "bitcoin.org",
      "language": "English"
    },
    {
      "title": "Ethereum Developer Documentation",
      "url": "https://ethereum.org/en/developers/docs/",
      "kind": "docs",
      "source": "ethereum.org",
      "language": "English"
    },
    {
      "title": "Learn Ethereum",
      "url": "https://ethereum.org/en/learn/",
      "kind": "docs",
      "source": "ethereum.org",
      "language": "English"
    }
  ],
  "DevOps": [
    {
      "title": "Site Reliability Engineering (free online book)",
      "url": "https://sre.google/sre-book/table-of-contents/",
      "kind": "book",
      "source": "sre.google",
      "language": "English"
    },
    {
      "title": "DORA Research",
      "url": "https://dora.dev/",
      "kind": "docs",
      "source": "dora.dev",
      "language": "English"
    },
    {
      "title": "Google Cloud DevOps Architecture",
      "url": "https://cloud.google.com/architecture/devops",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English"
    }
  ],
  "Software Testing & QA": [
    {
      "title": "ISTQB Certified Tester Foundation Level (CTFL)",
      "url": "https://www.istqb.org/certifications/certified-tester-foundation-level",
      "kind": "docs",
      "source": "istqb.org",
      "language": "English"
    },
    {
      "title": "ISTQB CTFL Sample Exam — Answers (PDF)",
      "url": "https://istqb.org/?sdm_process_download=1&download_id=3357",
      "kind": "pdf",
      "source": "istqb.org",
      "language": "English"
    },
    {
      "title": "Selenium Documentation",
      "url": "https://www.selenium.dev/documentation/",
      "kind": "docs",
      "source": "selenium.dev",
      "language": "English"
    },
    {
      "title": "Playwright Documentation",
      "url": "https://playwright.dev/docs/intro",
      "kind": "docs",
      "source": "playwright.dev",
      "language": "English"
    }
  ],
  "System Design": [
    {
      "title": "The System Design Primer",
      "url": "https://github.com/donnemartin/system-design-primer",
      "kind": "book",
      "source": "github.com/donnemartin",
      "language": "English"
    },
    {
      "title": "AWS Architecture Center",
      "url": "https://aws.amazon.com/architecture/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English"
    },
    {
      "title": "AWS Well-Architected Framework (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/framework/wellarchitected-framework.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English"
    },
    {
      "title": "Martin Fowler — Software Architecture Guide",
      "url": "https://martinfowler.com/architecture/",
      "kind": "docs",
      "source": "martinfowler.com",
      "language": "English"
    }
  ],
  "Cloud Computing": [
    {
      "title": "What Is Cloud Computing? (AWS)",
      "url": "https://aws.amazon.com/what-is-cloud-computing/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English"
    },
    {
      "title": "What Is Cloud Computing? (Google Cloud)",
      "url": "https://cloud.google.com/learn/what-is-cloud-computing",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English"
    },
    {
      "title": "What Is Cloud Computing? (Microsoft Azure)",
      "url": "https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing",
      "kind": "docs",
      "source": "azure.microsoft.com",
      "language": "English"
    },
    {
      "title": "Overview of Amazon Web Services (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English"
    }
  ],
  "Digital Marketing": [
    {
      "title": "Grow with Google — Digital Skills",
      "url": "https://learndigital.withgoogle.com/digitalgarage",
      "kind": "docs",
      "source": "learndigital.withgoogle.com",
      "language": "English"
    },
    {
      "title": "HubSpot Academy",
      "url": "https://academy.hubspot.com/",
      "kind": "docs",
      "source": "academy.hubspot.com",
      "language": "English"
    },
    {
      "title": "Meta for Business — Learn",
      "url": "https://www.facebook.com/business/learn",
      "kind": "docs",
      "source": "facebook.com",
      "language": "English"
    }
  ],
  "Video Editing": [
    {
      "title": "Premiere Pro User Guide",
      "url": "https://helpx.adobe.com/premiere-pro/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English"
    },
    {
      "title": "Learn Premiere Pro (Adobe)",
      "url": "https://www.adobe.com/learn/premiere-pro",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English"
    },
    {
      "title": "DaVinci Resolve 19 Reference Manual (PDF)",
      "url": "https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_19_Reference_Manual.pdf",
      "kind": "pdf",
      "source": "documents.blackmagicdesign.com",
      "language": "English"
    },
    {
      "title": "DaVinci Resolve Training",
      "url": "https://www.blackmagicdesign.com/products/davinciresolve/training",
      "kind": "docs",
      "source": "blackmagicdesign.com",
      "language": "English"
    }
  ]
};

export function resourcesForCourse(name: string): CourseResource[] {
  return courseResources[name] ?? [];
}
