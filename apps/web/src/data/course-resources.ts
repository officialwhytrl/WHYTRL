/**
 * Free learning resources per course: official documentation and legally
 * free PDFs/books, linked to their original publishers (never mirrored).
 * Every URL was verified to resolve when curated (2026-12-31):
 * 906 resources across 220 courses, 355 of them PDFs; 181 courses
 * have an external PDF, 102 of them a beginner-level PDF.
 * Each resource carries a level (beginner/intermediate/advanced) so a
 * learner can follow them step by step; the detail page sorts by level.
 * Courses without an external PDF rely on official docs plus the
 * WHYTRL outline PDF. No Bangla material was included: none could be
 * verified as genuinely available, so all listed resources are English.
 */
export interface CourseResource {
  title: string;
  url: string;
  kind: "pdf" | "docs" | "book";
  source: string;
  language: string;
  level: "beginner" | "intermediate" | "advanced";
}

export const courseResources: Record<string, CourseResource[]> = {
  "HTML5": [
    {
      "title": "HTML — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "WHATWG HTML Living Standard (print PDF)",
      "url": "https://html.spec.whatwg.org/print.pdf",
      "kind": "pdf",
      "source": "WHATWG",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "HTML Living Standard",
      "url": "https://html.spec.whatwg.org/multipage/",
      "kind": "docs",
      "source": "WHATWG",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The HTML Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/html-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Web Programming All-in-One For Dummies — Sample Chapter 1",
      "url": "https://catalogimages.wiley.com/images/db/pdf/9781394342099.excerpt.pdf",
      "kind": "pdf",
      "source": "Wiley (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Hello! HTML5 and CSS3 — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/7/23ad58a-cf2f-4d82-b2ad-3b6efe56b0b2/HH5aCSS3_SampleCh-01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "CSS3": [
    {
      "title": "CSS — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "CSS Snapshot 2024",
      "url": "https://www.w3.org/TR/css-2024/",
      "kind": "docs",
      "source": "W3C",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "CSS 2.2 Specification (PDF)",
      "url": "https://www.w3.org/TR/CSS22/css2.pdf",
      "kind": "pdf",
      "source": "W3C",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The CSS Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/css-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Web Performance in Action — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/5/b64e070-2237-4b08-b2cb-9e2bc09dad2e/Chapter%201%20sample.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Web Performance in Action — Sample Chapter 10",
      "url": "https://manning-content.s3.amazonaws.com/download/8/e4a616a-a429-4400-a4d6-cee4ba8a476e/Chapter%2010%20sample.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "JavaScript": [
    {
      "title": "JavaScript — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "ECMAScript 2024 Language Specification (PDF)",
      "url": "https://www.ecma-international.org/wp-content/uploads/ECMA-262_15th_edition_june_2024.pdf",
      "kind": "pdf",
      "source": "Ecma International",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "JavaScript Guide — MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Eloquent JavaScript, 4th Edition (free PDF, author)",
      "url": "https://eloquentjavascript.net/Eloquent_JavaScript.pdf",
      "kind": "pdf",
      "source": "Marijn Haverbeke (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The JavaScript Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/js-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "JavaScript Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/javascript-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion (publisher)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "JavaScript Crash Course — Sample Chapter 3",
      "url": "https://nostarch.com/download/JavaScriptCrashCourse_Chapter3.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Data Structures and Algorithms in JavaScript — Sample Chapter 14",
      "url": "https://nostarch.com/download/DataStructuresandAlgorithmsinJavaScript_ch14.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "TypeScript": [
    {
      "title": "TypeScript Documentation",
      "url": "https://www.typescriptlang.org/docs/",
      "kind": "docs",
      "source": "Microsoft / TypeScript",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "TypeScript Handbook",
      "url": "https://www.typescriptlang.org/docs/handbook/intro.html",
      "kind": "docs",
      "source": "Microsoft / TypeScript",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "TypeScript Deep Dive (free online book)",
      "url": "https://basarat.gitbook.io/typescript/",
      "kind": "book",
      "source": "Basarat Ali Syed",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The TypeScript Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/typescript-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "TypeScript Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/typescript-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion (publisher)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Angular Development with TypeScript — Sample Chapter 2",
      "url": "https://manning-content.s3.amazonaws.com/download/b/9d06b99-3e13-4f62-a395-8a6274bdf634/sample%20chapter%202.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Python": [
    {
      "title": "Python 3 Documentation",
      "url": "https://docs.python.org/3/",
      "kind": "docs",
      "source": "Python Software Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Think Python, 2nd Edition (free PDF)",
      "url": "https://greenteapress.com/thinkpython2/thinkpython2.pdf",
      "kind": "pdf",
      "source": "Allen B. Downey / Green Tea Press",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Python Tutorial",
      "url": "https://docs.python.org/3/tutorial/index.html",
      "kind": "docs",
      "source": "Python Software Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Python Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/python-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Python Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/python-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion (publisher)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Python for Everybody (free PDF)",
      "url": "https://do1.dr-chuck.com/pythonlearn/EN_us/pythonlearn.pdf",
      "kind": "pdf",
      "source": "Charles Severance (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Automate the Boring Stuff with Python, 3rd Edition — Sample Chapter 9",
      "url": "https://nostarch.com/download/AutomatetheBoringStuffwithPython3E_chapter9.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Java": [
    {
      "title": "Java Documentation",
      "url": "https://docs.oracle.com/en/java/",
      "kind": "docs",
      "source": "Oracle",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Java Language Specification, Java SE 21 (PDF)",
      "url": "https://docs.oracle.com/javase/specs/jls/se21/jls21.pdf",
      "kind": "pdf",
      "source": "Oracle",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The Java Tutorials",
      "url": "https://docs.oracle.com/javase/tutorial/",
      "kind": "docs",
      "source": "Oracle",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Think Java, 2nd Edition (free PDF)",
      "url": "https://greenteapress.com/thinkjava2/thinkjava2.pdf",
      "kind": "pdf",
      "source": "Green Tea Press (author/publisher)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Introduction to Programming Using Java, Version 9.0 (free PDF)",
      "url": "https://math.hws.edu/eck/cs124/downloads/javanotes9-linked.pdf",
      "kind": "pdf",
      "source": "David J. Eck / Hobart and William Smith Colleges",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Functional Programming in Java — Sample Chapter 4",
      "url": "https://manning-content.s3.amazonaws.com/download/2/b1e8a2e-c32d-4b3c-8384-226520c74fd5/SampleCh04.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The Java Virtual Machine Specification, Java SE 21 Edition (official PDF)",
      "url": "https://docs.oracle.com/javase/specs/jvms/se21/jvms21.pdf",
      "kind": "pdf",
      "source": "Oracle (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "C": [
    {
      "title": "C Language Reference — Microsoft Learn",
      "url": "https://learn.microsoft.com/en-us/cpp/c-language/?view=msvc-170",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ISO C Committee (WG14)",
      "url": "https://www.open-std.org/jtc1/sc22/wg14/",
      "kind": "docs",
      "source": "ISO/IEC JTC1/SC22/WG14",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "C23 Standard Draft N3220 (PDF)",
      "url": "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf",
      "kind": "pdf",
      "source": "ISO C Committee (WG14)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Beej's Guide to C Programming (free PDF, author)",
      "url": "https://beej.us/guide/bgc/pdf/bgc_a4_c_1.pdf",
      "kind": "pdf",
      "source": "Brian 'Beej' Hall (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The C Programming Language Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/c-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Bare Metal C — Sample Chapter 1",
      "url": "https://nostarch.com/download/samples/BareMetalC_Samplech1.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Beej's Guide to Network Programming (free PDF)",
      "url": "https://beej.us/guide/bgnet/pdf/bgnet_a4_c_1.pdf",
      "kind": "pdf",
      "source": "Brian \"Beej\" Hall (author)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Effective C, 2nd Edition — Sample Chapter 2",
      "url": "https://nostarch.com/download/EffectiveC2ndEdition_chapter2.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "C++": [
    {
      "title": "C++ Language Reference — Microsoft Learn",
      "url": "https://learn.microsoft.com/en-us/cpp/cpp/cpp-language-reference?view=msvc-170",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ISO C++ Committee (WG21)",
      "url": "https://www.open-std.org/jtc1/sc22/wg21/",
      "kind": "docs",
      "source": "ISO/IEC JTC1/SC22/WG21",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "C++23 Standard Draft N4950 (PDF)",
      "url": "https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2023/n4950.pdf",
      "kind": "pdf",
      "source": "ISO C++ Committee (WG21)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming: Principles and Practice Using C++, 2nd Edition — Sample Chapter 0",
      "url": "https://www.stroustrup.com/Programming/PPP2_Ch0.pdf",
      "kind": "pdf",
      "source": "Bjarne Stroustrup (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "C++ sans CS106 (Stanford CS106B handout PDF)",
      "url": "https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1084/handouts/H38%20C++sans%20CS106.pdf",
      "kind": "pdf",
      "source": "Stanford University",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Functional Programming in C++ — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/e/7909568-d9df-4945-8f52-d087bbf41925/9781617293818_samplec01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "C#": [
    {
      "title": "C# Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ECMA-334 C# Language Specification, 7th Edition (PDF)",
      "url": "https://www.ecma-international.org/wp-content/uploads/ECMA-334_7th_edition_december_2023.pdf",
      "kind": "pdf",
      "source": "Ecma International",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "C# Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The C# Yellow Book (free PDF, author)",
      "url": "https://www.robmiles.com/s/CSharp-Book-2016-Rob-Miles.pdf",
      "kind": "pdf",
      "source": "Rob Miles (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "C# Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/csharp-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion (publisher)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": ".NET Book Zero (free PDF)",
      "url": "https://www.charlespetzold.com/dotnet/DotNetBookZero10.pdf",
      "kind": "pdf",
      "source": "Charles Petzold (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": ".NET Core in Action — Sample Chapter 2",
      "url": "https://manning-content.s3.amazonaws.com/download/5/9c28c36-2c3b-4d84-af13-ab9c241fab93/SampleChapter-02.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": ".NET Microservices: Architecture for Containerized .NET Applications (free PDF)",
      "url": "https://github.com/dotnet-architecture/eBooks/raw/main/current/microservices/NET-Microservices-Architecture-for-Containerized-NET-Applications.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "PHP": [
    {
      "title": "PHP Manual",
      "url": "https://www.php.net/manual/en/",
      "kind": "docs",
      "source": "The PHP Group",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PHP Documentation Downloads",
      "url": "https://www.php.net/docs.php",
      "kind": "docs",
      "source": "The PHP Group",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PHP: The Right Way (free online book)",
      "url": "https://phptherightway.com/",
      "kind": "book",
      "source": "Josh Lockhart & PHP Community",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The PHP Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/php-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PHP Crash Course — Sample Chapter 7",
      "url": "https://nostarch.com/download/PHPCrashCourse_Chapter7.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Go": [
    {
      "title": "Go Documentation",
      "url": "https://go.dev/doc/",
      "kind": "docs",
      "source": "The Go Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Go Programming Language Specification",
      "url": "https://go.dev/ref/spec",
      "kind": "docs",
      "source": "The Go Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The Little Go Book (free PDF)",
      "url": "https://www.openmymind.net/assets/go/go.pdf",
      "kind": "pdf",
      "source": "Karl Seguin",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Go Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/go-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "How To Code in Go (free PDF)",
      "url": "https://assets.digitalocean.com/books/how-to-code-in-go.pdf",
      "kind": "pdf",
      "source": "DigitalOcean",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Network Programming with Go — Sample Chapter 2",
      "url": "https://nostarch.com/download/samples/NetworkProgrammingWithGo_Chapter2.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Rust": [
    {
      "title": "The Rust Programming Language (The Book)",
      "url": "https://doc.rust-lang.org/book/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Rust by Example",
      "url": "https://doc.rust-lang.org/rust-by-example/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Rust Reference",
      "url": "https://doc.rust-lang.org/reference/",
      "kind": "docs",
      "source": "The Rust Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learning Rust from Zero (free PDF, CC BY-NC-ND)",
      "url": "https://andyshiue.github.io/learning-rust-from-zero/en/book.pdf",
      "kind": "pdf",
      "source": "Andy Shiue (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Rust Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/rust-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Rust Programming Language, 2nd Edition — Sample Chapter 2",
      "url": "https://nostarch.com/download/Rust2e_sample%20chapter.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Comprehensive Rust (free PDF)",
      "url": "https://google.github.io/comprehensive-rust/comprehensive-rust.pdf",
      "kind": "pdf",
      "source": "Google (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Swift": [
    {
      "title": "The Swift Programming Language",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "docs",
      "source": "Swift.org / Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "A Swift Tour",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour",
      "kind": "docs",
      "source": "Swift.org / Apple",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Swift Documentation",
      "url": "https://www.swift.org/documentation/",
      "kind": "docs",
      "source": "Swift.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Classic Computer Science Problems in Swift — Sample Chapter 2",
      "url": "https://manning-content.s3.amazonaws.com/download/d/febc071-e1b7-46a0-aa66-c8c4511d0260/Chapter2SAMPLE.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Classic Computer Science Problems in Swift — Sample Chapter 4",
      "url": "https://manning-content.s3.amazonaws.com/download/1/10d2f0d-db29-4c85-bed1-94b80a3c0ef7/Chapter4SAMPLE.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "iOS Development with Swift — Sample Chapter 15",
      "url": "https://manning-content.s3.amazonaws.com/download/9/1362e4d-21af-4593-8b46-738fb7afd2f5/SC-15.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Swift in Depth — Sample Chapter 2: Modeling Data with Enums",
      "url": "https://manning-content.s3.amazonaws.com/download/d/1518fe2-65ed-4ccf-a6bb-12aefb158e3e/sample_ch02_Veen_Swift-in-Depth_corr_November30.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Your First Swift App — Sample Chapter",
      "url": "https://leanpub.com/yourfirstswiftapp/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Kotlin": [
    {
      "title": "Kotlin Documentation",
      "url": "https://kotlinlang.org/docs/home.html",
      "kind": "docs",
      "source": "JetBrains / Kotlin",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Kotlin Language Reference (PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "JetBrains / Kotlin",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Kotlin Language Specification",
      "url": "https://kotlinlang.org/spec/",
      "kind": "docs",
      "source": "JetBrains / Kotlin",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Kotlin in Action — Sample Chapter 6",
      "url": "https://manning-content.s3.amazonaws.com/download/5/1883cb8-1a4e-4ac8-8aaf-b30f28cd1d22/SampleChapter-06.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kotlin for the Curious — Sample Chapter 4",
      "url": "https://nostarch.com/download/KotlinFromScratch_chapter4.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kotlin Language Specification (official PDF)",
      "url": "https://kotlinlang.org/spec/pdf/kotlin-spec.pdf",
      "kind": "pdf",
      "source": "JetBrains (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Dart": [
    {
      "title": "Dart Guides",
      "url": "https://dart.dev/guides",
      "kind": "docs",
      "source": "Dart / Google",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "A Tour of the Dart Language",
      "url": "https://dart.dev/language",
      "kind": "docs",
      "source": "Dart / Google",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Dart Language Specification, Draft (PDF)",
      "url": "https://dart.dev/guides/language/specifications/DartLangSpecDraft.pdf",
      "kind": "pdf",
      "source": "Dart / Google",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming Flutter — Sample Chapter: Give the App Your Personal Touch",
      "url": "https://media.pragprog.com/titles/czflutr/personal.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming Flutter — Sample Chapter: Navigation and InheritedWidget",
      "url": "https://media.pragprog.com/titles/czflutr/navigation.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Ruby": [
    {
      "title": "Ruby Documentation",
      "url": "https://www.ruby-lang.org/en/documentation/",
      "kind": "docs",
      "source": "Ruby Community",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Ruby API Documentation",
      "url": "https://docs.ruby-lang.org/en/master/",
      "kind": "docs",
      "source": "Ruby Community",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Why's (Poignant) Guide to Ruby (free online book)",
      "url": "https://poignant.guide/book/",
      "kind": "book",
      "source": "why the lucky stiff",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ruby Is For Fun — Sample Chapter",
      "url": "https://leanpub.com/rubyisforfun/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ruby for Rails — Sample Chapter 5",
      "url": "https://manning-content.s3.amazonaws.com/download/0/bf24152-1a43-4d46-b79a-03cc13e74605/black_ch05.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Ruby for Rails — Sample Chapter 10",
      "url": "https://manning-content.s3.amazonaws.com/download/0/7581478-7b7d-446d-a382-f9316907b7e3/black_ch10.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Scala": [
    {
      "title": "Scala Documentation",
      "url": "https://docs.scala-lang.org/",
      "kind": "docs",
      "source": "Scala Center / EPFL",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Tour of Scala",
      "url": "https://docs.scala-lang.org/tour/tour-of-scala.html",
      "kind": "docs",
      "source": "Scala Center",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Scala 2.13 Language Specification (PDF)",
      "url": "https://scala-lang.org/files/archive/spec/2.13/spec.pdf",
      "kind": "pdf",
      "source": "Scala / EPFL",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming in Scala — Sample Chapter 1: A Scalable Language",
      "url": "https://www.artima.com/samples/chapter1.pdf",
      "kind": "pdf",
      "source": "Artima Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming in Scala — Sample Chapter 2: First Steps in Scala",
      "url": "https://www.artima.com/samples/chapter2.pdf",
      "kind": "pdf",
      "source": "Artima Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Scala in Action — Sample Chapter 1: Why Scala?",
      "url": "https://manning-content.s3.amazonaws.com/download/5/7b52dc3-d6ba-4191-a8c8-afca24c4d79e/SiA_sample1.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Perl": [
    {
      "title": "Perl Documentation (perldoc)",
      "url": "https://perldoc.perl.org/",
      "kind": "docs",
      "source": "The Perl Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Perl Introduction",
      "url": "https://perldoc.perl.org/perlintro",
      "kind": "docs",
      "source": "The Perl Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Modern Perl (free PDF, CC BY-NC-ND)",
      "url": "https://www.onyxneon.com/downloads/modern_perl_ebook.pdf",
      "kind": "pdf",
      "source": "chromatic / Onyx Neon Press",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Beginning Perl, Chapter 1: First Steps (official chapter PDF)",
      "url": "https://blob.perl.org/books/beginning-perl/3145_Chap01.pdf",
      "kind": "pdf",
      "source": "perl.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Beginning Perl — Sample Chapter 2: Starting to Code",
      "url": "https://blob.perl.org/books/beginning-perl/3145_Chap02.pdf",
      "kind": "pdf",
      "source": "Perl.org (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Beginning Perl — Sample Chapter 3: Lists and Hashes",
      "url": "https://blob.perl.org/books/beginning-perl/3145_Chap03.pdf",
      "kind": "pdf",
      "source": "Perl.org (official)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "R": [
    {
      "title": "R Manuals",
      "url": "https://cran.r-project.org/manuals.html",
      "kind": "docs",
      "source": "CRAN / R Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "An Introduction to R (PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-intro.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The R Language Definition (PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-lang.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "R Data Import/Export (official PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-data.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "R Installation and Administration (official PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-admin.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Writing R Extensions (official PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-exts.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "R Internals (official PDF)",
      "url": "https://cran.r-project.org/doc/manuals/r-release/R-ints.pdf",
      "kind": "pdf",
      "source": "R Core Team / CRAN (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "MATLAB": [
    {
      "title": "MATLAB Academy / Onramp (MathWorks)",
      "url": "https://matlabacademy.mathworks.com/",
      "kind": "docs",
      "source": "MathWorks",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MATLAB Primer (PDF)",
      "url": "https://people.ohio.edu/williams/html/PDF/MATLABPrimer.pdf",
      "kind": "pdf",
      "source": "Ohio University",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MATLAB Primer (Berkeley)",
      "url": "https://eml.berkeley.edu/~mcfadden/e240a_sp98/matlab-primer.html",
      "kind": "docs",
      "source": "UC Berkeley",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Introduction to MATLAB (university PDF)",
      "url": "http://amadeus.math.iit.edu/~fass/Notes100_MATLABPrint.pdf",
      "kind": "pdf",
      "source": "Illinois Institute of Technology",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MATLAB Primer, 3rd Edition (university PDF)",
      "url": "https://www.math.utah.edu/faq/matlab/tutorial/primer.pdf",
      "kind": "pdf",
      "source": "University of Utah",
      "language": "English",
      "level": "beginner"
    }
  ],
  "SQL": [
    {
      "title": "PostgreSQL Documentation",
      "url": "https://www.postgresql.org/docs/current/",
      "kind": "docs",
      "source": "PostgreSQL Global Development Group",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PostgreSQL 17 Documentation (PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/17/postgresql-17-A4.pdf",
      "kind": "pdf",
      "source": "PostgreSQL Global Development Group",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "SQLite Documentation",
      "url": "https://www.sqlite.org/docs.html",
      "kind": "docs",
      "source": "SQLite Consortium",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The SQL Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/sql-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PostGIS in Action — Sample Chapter (Appendix C: SQL Primer)",
      "url": "https://manning-content.s3.amazonaws.com/download/0/07eb1f7-621e-428c-a840-f47ec3456eff/PostGISiA_sampleAppC.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Bash/Shell": [
    {
      "title": "Bash Reference Manual (author's site)",
      "url": "https://tiswww.case.edu/php/chet/bash/bashref.html",
      "kind": "docs",
      "source": "Chet Ramey / Case Western Reserve University",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Bash Guide for Beginners (PDF)",
      "url": "https://tldp.org/LDP/Bash-Beginners-Guide/Bash-Beginners-Guide.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Advanced Bash-Scripting Guide (PDF)",
      "url": "https://tldp.org/LDP/abs/abs-guide.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English",
      "level": "beginner"
    }
  ],
  "PowerShell": [
    {
      "title": "PowerShell Documentation",
      "url": "https://learn.microsoft.com/en-us/powershell/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PowerShell 101",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PowerShell Scripting Reference",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/overview",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Monad Manifesto (historical design document, PDF)",
      "url": "https://raw.githubusercontent.com/MicrosoftDocs/PowerShell-Docs/main/assets/MonadManifesto.pdf",
      "kind": "pdf",
      "source": "Microsoft (official repo)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Objective-C": [
    {
      "title": "Objective-C — Apple Developer Documentation",
      "url": "https://developer.apple.com/documentation/objectivec",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming with Objective-C (Apple Archive)",
      "url": "https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/Introduction/Introduction.html",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Objective-C Runtime Programming Guide (Apple Archive)",
      "url": "https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjCRuntimeGuide/Introduction/Introduction.html",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Objective-C Programming (university course material PDF)",
      "url": "https://www.sathyabama.ac.in/sites/default/files/course-material/2020-10/UNIT3_0.pdf",
      "kind": "pdf",
      "source": "Sathyabama Institute of Science and Technology (university)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Assembly": [
    {
      "title": "NASM Documentation",
      "url": "https://www.nasm.us/doc/",
      "kind": "docs",
      "source": "NASM Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "NASM Manual (PDF)",
      "url": "https://www.nasm.us/xdoc/2.16.03/nasmdoc.pdf",
      "kind": "pdf",
      "source": "NASM Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "x86 Assembly Guide (University of Virginia)",
      "url": "https://www.cs.virginia.edu/~evans/cs216/guides/x86.html",
      "kind": "docs",
      "source": "University of Virginia",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Intel 64 and IA-32 Architectures Software Developer's Manual (official PDF)",
      "url": "https://cdrdv2.intel.com/v1/dl/getContent/671200",
      "kind": "pdf",
      "source": "Intel (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming from the Ground Up (free PDF)",
      "url": "https://download.savannah.gnu.org/releases/pgubook/ProgrammingGroundUp-1-0-booksize.pdf",
      "kind": "pdf",
      "source": "Jonathan Bartlett (author) / GNU Savannah",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Visual Basic": [
    {
      "title": "Visual Basic Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Visual Basic Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Visual Basic Language Specification 11.0 (PDF)",
      "url": "https://raw.githubusercontent.com/ljw1004/vbspec/gh-pages/Visual%20Basic%20Language%20Specification.pdf",
      "kind": "pdf",
      "source": "Microsoft (specification)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "VBA": [
    {
      "title": "VBA Language Reference",
      "url": "https://learn.microsoft.com/en-us/office/vba/api/overview/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Getting Started with VBA in Office",
      "url": "https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MS-VBAL: VBA Language Specification (PDF)",
      "url": "https://officeprotocoldoc.z19.web.core.windows.net/files/MS-VBAL/%5bMS-VBAL%5d-240521.pdf",
      "kind": "pdf",
      "source": "Microsoft Open Specifications",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Lua": [
    {
      "title": "Lua 5.4 Reference Manual",
      "url": "https://www.lua.org/manual/5.4/",
      "kind": "docs",
      "source": "PUC-Rio / Lua.org",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming in Lua (first edition, free online)",
      "url": "https://www.lua.org/pil/contents.html",
      "kind": "book",
      "source": "Roberto Ierusalimschy / Lua.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Lua 5.0 Reference Manual (PDF)",
      "url": "https://www.lua.org/ftp/refman-5.0.pdf",
      "kind": "pdf",
      "source": "PUC-Rio / Lua.org",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Haskell": [
    {
      "title": "Haskell Documentation",
      "url": "https://www.haskell.org/documentation/",
      "kind": "docs",
      "source": "Haskell.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Haskell 2010 Language Report (PDF)",
      "url": "https://www.haskell.org/definition/haskell2010.pdf",
      "kind": "pdf",
      "source": "Haskell.org",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Learn You a Haskell for Great Good! (free online book)",
      "url": "https://learnyouahaskell.github.io/chapters.html",
      "kind": "book",
      "source": "Miran Lipovaca",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Erlang": [
    {
      "title": "Erlang/OTP Documentation",
      "url": "https://www.erlang.org/doc",
      "kind": "docs",
      "source": "Erlang/OTP Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn You Some Erlang for Great Good! (free online book)",
      "url": "https://learnyousomeerlang.com/content",
      "kind": "book",
      "source": "Fred Hebert",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Erlang/OTP System Documentation (PDF)",
      "url": "https://www.erlang.org/docs/26/pdf/otp-system-documentation.pdf",
      "kind": "pdf",
      "source": "Erlang/OTP Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Erlang/OTP System Documentation, OTP 25 (official PDF)",
      "url": "https://www.erlang.org/docs/25/pdf/otp-system-documentation.pdf",
      "kind": "pdf",
      "source": "Erlang/OTP (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming Erlang — Sample Chapter",
      "url": "https://media.pragprog.com/titles/jaerlang2/intro.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Elixir": [
    {
      "title": "Elixir Documentation",
      "url": "https://elixir-lang.org/docs.html",
      "kind": "docs",
      "source": "Elixir Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Elixir Standard Library (HexDocs)",
      "url": "https://hexdocs.pm/elixir/Kernel.html",
      "kind": "docs",
      "source": "Elixir Project / HexDocs",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Elixir School (free lessons)",
      "url": "https://elixirschool.com/en",
      "kind": "docs",
      "source": "Elixir School Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Elixir in Action, 2nd Edition — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/9/96a81b9-a2f4-4b53-b4b5-8cc34d47a099/9781617295027_Sample_01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Elixir in Action — Sample Chapter 9: Isolating Error Effects",
      "url": "https://manning-content.s3.amazonaws.com/download/5/1e54d85-35f5-499e-bf89-9b327a02447a/elixir-in-action-CH09.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Clojure": [
    {
      "title": "Clojure Guides",
      "url": "https://clojure.org/guides/getting_started",
      "kind": "docs",
      "source": "Clojure Team",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Clojure Reference",
      "url": "https://clojure.org/reference/reader",
      "kind": "docs",
      "source": "Clojure Team",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Clojure for the Brave and True (free online)",
      "url": "https://www.braveclojure.com/clojure-for-the-brave-and-true/",
      "kind": "book",
      "source": "Daniel Higginbotham",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Clojure Cheat Sheet (PDF)",
      "url": "https://raw.githubusercontent.com/jafingerhut/clojure-cheatsheets/master/pdf/cheatsheet-a4-color.pdf",
      "kind": "pdf",
      "source": "Andy Fingerhut (maintainer)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "F#": [
    {
      "title": "F# Documentation",
      "url": "https://learn.microsoft.com/en-us/dotnet/fsharp/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "F# Language Specification 4.1 (PDF)",
      "url": "https://fsharp.org/specs/language-spec/4.1/FSharpSpec-4.1-latest.pdf",
      "kind": "pdf",
      "source": "F# Software Foundation",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "F# Language Reference",
      "url": "https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Groovy": [
    {
      "title": "Apache Groovy Documentation",
      "url": "https://groovy-lang.org/documentation.html",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Groovy Language Documentation",
      "url": "https://docs.groovy-lang.org/latest/html/documentation/",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Groovy Syntax",
      "url": "https://groovy-lang.org/syntax.html",
      "kind": "docs",
      "source": "Apache Groovy Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Groovy Documentation (official PDF)",
      "url": "https://docs.groovy-lang.org/docs/latest/html/documentation/index.pdf",
      "kind": "pdf",
      "source": "Apache Groovy project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Groovy in Action, Second Edition — Sample Chapter 2: Groovy Basics",
      "url": "https://manning-content.s3.amazonaws.com/download/0/82bc06b-3880-47aa-9522-53cd88bcfe18/GroovyiA2_CH02.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Groovy in Action, Second Edition — Sample Chapter 18: Concurrent Groovy with GPars",
      "url": "https://manning-content.s3.amazonaws.com/download/7/c7e285f-d8da-476e-b4b7-54edf3cdf3be/GroovyinA1_CH18.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Julia": [
    {
      "title": "Julia Documentation",
      "url": "https://docs.julialang.org/en/v1/",
      "kind": "docs",
      "source": "The Julia Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Julia Documentation (PDF)",
      "url": "https://raw.githubusercontent.com/JuliaLang/docs.julialang.org/assets/julia-1.13.5.pdf",
      "kind": "pdf",
      "source": "The Julia Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Think Julia (free online book)",
      "url": "https://benlauwens.github.io/ThinkJulia.jl/latest/book.html",
      "kind": "book",
      "source": "Ben Lauwens & Allen Downey",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Julia 1.10 Documentation (official PDF)",
      "url": "https://raw.githubusercontent.com/JuliaLang/docs.julialang.org/assets/julia-1.10.4.pdf",
      "kind": "pdf",
      "source": "JuliaLang (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Solidity": [
    {
      "title": "Solidity Documentation",
      "url": "https://docs.soliditylang.org/en/latest/",
      "kind": "docs",
      "source": "Solidity Team / Ethereum Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Solidity Documentation (PDF)",
      "url": "https://docs.soliditylang.org/_/downloads/en/latest/pdf/",
      "kind": "pdf",
      "source": "Solidity Team / Ethereum Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Solidity by Example",
      "url": "https://solidity-by-example.org/",
      "kind": "docs",
      "source": "Solidity by Example (community)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Zig": [
    {
      "title": "Zig Language Reference",
      "url": "https://ziglang.org/documentation/master/",
      "kind": "docs",
      "source": "Zig Software Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Zig Standard Library Documentation",
      "url": "https://ziglang.org/documentation/master/std/",
      "kind": "docs",
      "source": "Zig Software Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Zig Guide",
      "url": "https://zig.guide/",
      "kind": "docs",
      "source": "Zig Guide (community)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Zig in Depth — Sample Chapter",
      "url": "https://leanpub.com/zigindepth/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Nim": [
    {
      "title": "Nim Documentation",
      "url": "https://nim-lang.org/documentation.html",
      "kind": "docs",
      "source": "Nim Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Nim Manual",
      "url": "https://nim-lang.org/docs/manual.html",
      "kind": "docs",
      "source": "Nim Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Nim Basics (free tutorial)",
      "url": "https://narimiran.github.io/nim-basics/",
      "kind": "docs",
      "source": "narimiran (community)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Nim in Action — Sample Chapter 1: Why Nim?",
      "url": "https://manning-content.s3.amazonaws.com/download/4/7959d94-c1c2-499b-b958-aba99935f853/SampleCh01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Crystal": [
    {
      "title": "Crystal Language Reference",
      "url": "https://crystal-lang.org/reference/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Crystal API Documentation",
      "url": "https://crystal-lang.org/api/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Crystal Getting Started",
      "url": "https://crystal-lang.org/reference/getting_started/",
      "kind": "docs",
      "source": "Crystal Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming Crystal — Sample Chapter: Foundations",
      "url": "https://media.pragprog.com/titles/crystal/foundations.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "D": [
    {
      "title": "D Language Specification",
      "url": "https://dlang.org/spec/spec.html",
      "kind": "docs",
      "source": "D Language Foundation",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Programming in D (free PDF)",
      "url": "https://ddili.org/ders/d.en/Programming_in_D.pdf",
      "kind": "pdf",
      "source": "Ali Cehreli",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "D Language Tour",
      "url": "https://tour.dlang.org/",
      "kind": "docs",
      "source": "D Language Foundation",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Fortran": [
    {
      "title": "Fortran-lang Learn",
      "url": "https://fortran-lang.org/learn/",
      "kind": "docs",
      "source": "Fortran-lang Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Fortran 2018 Standard Draft 18-007r1 (PDF)",
      "url": "https://j3-fortran.org/doc/year/18/18-007r1.pdf",
      "kind": "pdf",
      "source": "J3 Fortran Committee",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Fortran Quickstart Tutorial",
      "url": "https://fortran-lang.org/learn/quickstart/",
      "kind": "docs",
      "source": "Fortran-lang Community",
      "language": "English",
      "level": "beginner"
    }
  ],
  "COBOL": [
    {
      "title": "GnuCOBOL Guides",
      "url": "https://gnucobol.sourceforge.io/guides.html",
      "kind": "docs",
      "source": "GnuCOBOL Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "GnuCOBOL Programmer's Guide (HTML)",
      "url": "https://gnucobol.sourceforge.io/HTML/gnucobpg.html",
      "kind": "docs",
      "source": "GnuCOBOL Project",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "GnuCOBOL Documentation (PDF)",
      "url": "https://gnucobol.sourceforge.io/doc/gnucobol.pdf",
      "kind": "pdf",
      "source": "GnuCOBOL Project",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Pascal": [
    {
      "title": "Free Pascal Documentation",
      "url": "https://www.freepascal.org/docs.html",
      "kind": "docs",
      "source": "Free Pascal Team",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Free Pascal Reference Guide (PDF)",
      "url": "https://downloads.freepascal.org/fpc/docs-pdf/ref.pdf",
      "kind": "pdf",
      "source": "Free Pascal Team",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Free Pascal User's Guide (PDF)",
      "url": "https://downloads.freepascal.org/fpc/docs-pdf/user.pdf",
      "kind": "pdf",
      "source": "Free Pascal Team",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Delphi": [
    {
      "title": "Object Pascal — Free Pascal Wiki",
      "url": "https://wiki.freepascal.org/Object_Pascal",
      "kind": "docs",
      "source": "Free Pascal Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Object Pascal Handbook (author's book page)",
      "url": "https://www.marcocantu.com/objectpascalhandbook/",
      "kind": "book",
      "source": "Marco Cantu",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Free Pascal Documentation",
      "url": "https://www.freepascal.org/docs.html",
      "kind": "docs",
      "source": "Free Pascal Team",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Free Pascal Programmer's Guide (official PDF)",
      "url": "https://downloads.freepascal.org/fpc/docs-pdf/prog.pdf",
      "kind": "pdf",
      "source": "Free Pascal (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Ada": [
    {
      "title": "Learn Ada — AdaCore",
      "url": "https://learn.adacore.com/",
      "kind": "docs",
      "source": "AdaCore",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ada Reference Manual (home)",
      "url": "http://www.ada-auth.org/arm.html",
      "kind": "docs",
      "source": "Ada Rapporteur Group",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Ada Reference Manual, 2022 with Amendment 1 (PDF)",
      "url": "http://www.ada-auth.org/standards/22rm_w_amd1/RM-All.pdf",
      "kind": "pdf",
      "source": "Ada Rapporteur Group",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Lisp": [
    {
      "title": "Common Lisp HyperSpec",
      "url": "https://www.lispworks.com/documentation/HyperSpec/Front/index.htm",
      "kind": "docs",
      "source": "LispWorks",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Practical Common Lisp (free online book)",
      "url": "https://gigamonkeys.com/book/",
      "kind": "book",
      "source": "Peter Seibel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Common Lisp: A Gentle Introduction to Symbolic Computation (free PDF)",
      "url": "https://www.cs.cmu.edu/~dst/LispBook/book.pdf",
      "kind": "pdf",
      "source": "David S. Touretzky / Carnegie Mellon University",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Scheme": [
    {
      "title": "Scheme.org",
      "url": "https://www.scheme.org/",
      "kind": "docs",
      "source": "Scheme Community",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Revised7 Report on Scheme — R7RS Small (PDF)",
      "url": "https://small.r7rs.org/attachment/r7rs.pdf",
      "kind": "pdf",
      "source": "Scheme Language Steering Committee",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Structure and Interpretation of Computer Programs (PDF)",
      "url": "https://web.mit.edu/6.001/6.037/sicp.pdf",
      "kind": "pdf",
      "source": "Abelson & Sussman / MIT",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Prolog": [
    {
      "title": "SWI-Prolog Documentation",
      "url": "https://www.swi-prolog.org/pldoc/man?section=quickstart",
      "kind": "docs",
      "source": "SWI-Prolog Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn Prolog Now! (free online book)",
      "url": "https://www.let.rug.nl/bos/lpn/",
      "kind": "book",
      "source": "Blackburn, Bos & Striegnitz",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "SWI-Prolog Reference Manual (PDF)",
      "url": "https://www.swi-prolog.org/download/stable/doc/SWI-Prolog-11.0.4.pdf",
      "kind": "pdf",
      "source": "SWI-Prolog Project",
      "language": "English",
      "level": "advanced"
    }
  ],
  "OCaml": [
    {
      "title": "OCaml Documentation",
      "url": "https://ocaml.org/docs",
      "kind": "docs",
      "source": "OCaml Project / Inria",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The OCaml System Manual",
      "url": "https://ocaml.org/manual/",
      "kind": "docs",
      "source": "Inria",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "OCaml Reference Manual 5.3 (PDF)",
      "url": "https://ocaml.org/manual/5.3/ocaml-5.3-refman.pdf",
      "kind": "pdf",
      "source": "Inria",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Apex": [
    {
      "title": "Apex Basics & Database — Salesforce Trailhead",
      "url": "https://trailhead.salesforce.com/content/learn/modules/apex_database",
      "kind": "docs",
      "source": "Salesforce Trailhead",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Apex Code Overview — Salesforce Help",
      "url": "https://help.salesforce.com/s/articleView?language=en_US&id=platform.code_about.htm&type=5",
      "kind": "docs",
      "source": "Salesforce",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Apex Developer Guide (official PDF)",
      "url": "http://resources.docs.salesforce.com/264/latest/en-us/sfdc/pdf/salesforce_apex_developer_guide.pdf",
      "kind": "pdf",
      "source": "Salesforce",
      "language": "English",
      "level": "beginner"
    }
  ],
  "ABAP": [
    {
      "title": "ABAP Keyword Documentation",
      "url": "https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-us/index.htm",
      "kind": "docs",
      "source": "SAP",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ABAP Cloud Documentation",
      "url": "https://help.sap.com/docs/abap-cloud/abap-keyword-documentation",
      "kind": "docs",
      "source": "SAP",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "ABAP Cheat Sheets (SAP Samples)",
      "url": "https://github.com/SAP-samples/abap-cheat-sheets",
      "kind": "docs",
      "source": "SAP Samples / GitHub",
      "language": "English",
      "level": "advanced"
    }
  ],
  "SAS": [
    {
      "title": "SAS Documentation",
      "url": "https://support.sas.com/en/documentation.html",
      "kind": "docs",
      "source": "SAS Institute",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Base SAS Documentation",
      "url": "https://support.sas.com/documentation/onlinedoc/base/",
      "kind": "docs",
      "source": "SAS Institute",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Base SAS Procedures Guide (PDF)",
      "url": "https://documentation.sas.com/api/collections/pgmsascdc/v_031/docsets/proc/content/proc.pdf?locale=en",
      "kind": "pdf",
      "source": "SAS Institute",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Scratch": [
    {
      "title": "Scratch Ideas & Tutorials",
      "url": "https://scratch.mit.edu/ideas",
      "kind": "docs",
      "source": "MIT Media Lab / Scratch Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Scratch Wiki",
      "url": "https://en.scratch-wiki.info/wiki/Scratch_Wiki_Home",
      "kind": "docs",
      "source": "Scratch Wiki Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learning Scratch (PDF)",
      "url": "https://el.media.mit.edu/logo-foundation/docs/LearningScratch.pdf",
      "kind": "pdf",
      "source": "MIT Media Lab",
      "language": "English",
      "level": "beginner"
    }
  ],
  "GraphQL": [
    {
      "title": "GraphQL Learn",
      "url": "https://graphql.org/learn/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "GraphQL Specification",
      "url": "https://spec.graphql.org/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "GraphQL Specification, October 2021 Edition",
      "url": "https://spec.graphql.org/October2021/",
      "kind": "docs",
      "source": "GraphQL Foundation",
      "language": "English",
      "level": "advanced"
    }
  ],
  "WebAssembly": [
    {
      "title": "WebAssembly Developer's Guide",
      "url": "https://webassembly.org/getting-started/developers-guide/",
      "kind": "docs",
      "source": "WebAssembly Community Group",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "WebAssembly Core Specification (PDF)",
      "url": "https://webassembly.github.io/spec/core/_download/WebAssembly.pdf",
      "kind": "pdf",
      "source": "WebAssembly Community Group",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "WebAssembly — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/WebAssembly",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "WebAssembly Threads Proposal (official PDF)",
      "url": "https://webassembly.github.io/threads/core/_download/WebAssembly.pdf",
      "kind": "pdf",
      "source": "WebAssembly Community Group (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "VHDL": [
    {
      "title": "GHDL Documentation",
      "url": "https://ghdl.github.io/ghdl/",
      "kind": "docs",
      "source": "GHDL Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "VHDL Tutorial: Learn by Example (UC Riverside)",
      "url": "http://esd.cs.ucr.edu/labs/tutorial/",
      "kind": "docs",
      "source": "University of California, Riverside",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The VHDL Cookbook, Chapter 1 (PDF)",
      "url": "http://esd.cs.ucr.edu/vhdlcook/VHDL-Cookbook-1.pdf",
      "kind": "pdf",
      "source": "Peter J. Ashenden / UC Riverside",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Verilog": [
    {
      "title": "Verilog Tutorial — ChipVerify",
      "url": "https://www.chipverify.com/verilog/verilog-tutorial",
      "kind": "docs",
      "source": "ChipVerify",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Icarus Verilog Documentation",
      "url": "https://steveicarus.github.io/iverilog/",
      "kind": "docs",
      "source": "Icarus Verilog Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "EE 382N Verilog Manual (UT Austin)",
      "url": "https://users.ece.utexas.edu/~patt/24s.382N/tools/verilog_manual.html",
      "kind": "docs",
      "source": "University of Texas at Austin",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Verilog Tutorial Lesson 1: Wires (PDF)",
      "url": "https://zipcpu.com/tutorial/lsn-01-wires.pdf",
      "kind": "pdf",
      "source": "Dan Gisselquist / ZipCPU (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Verilog Tutorial Lesson 3: Finite State Machines (PDF)",
      "url": "https://zipcpu.com/tutorial/lsn-03-fsm.pdf",
      "kind": "pdf",
      "source": "Dan Gisselquist / ZipCPU (author)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "CUDA": [
    {
      "title": "CUDA Toolkit Documentation",
      "url": "https://docs.nvidia.com/cuda/",
      "kind": "docs",
      "source": "NVIDIA",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "CUDA C++ Programming Guide (PDF)",
      "url": "https://docs.nvidia.com/cuda/pdf/CUDA_C_Programming_Guide.pdf",
      "kind": "pdf",
      "source": "NVIDIA",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "CUDA C++ Best Practices Guide",
      "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html",
      "kind": "docs",
      "source": "NVIDIA",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Tcl": [
    {
      "title": "Tcl/Tk Documentation",
      "url": "https://www.tcl-lang.org/doc/",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Tcl Tutorial",
      "url": "https://www.tcl-lang.org/man/tcl8.6/tutorial/tcltutorial.html",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Tcl 8.6 Command Reference",
      "url": "https://www.tcl-lang.org/man/tcl8.6/TclCmd/contents.htm",
      "kind": "docs",
      "source": "Tcl Core Team",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Tcl Tutorial (official PDF book)",
      "url": "https://www.tcl-lang.org/man/tcltutorial/book/pdf/tutorial.pdf",
      "kind": "pdf",
      "source": "Tcl project (tcl-lang.org)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Awk": [
    {
      "title": "Awk — POSIX Utility Reference (The Open Group)",
      "url": "https://pubs.opengroup.org/onlinepubs/9699919799/utilities/awk.html",
      "kind": "docs",
      "source": "The Open Group",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Awk Tutorial — Grymoire",
      "url": "https://www.grymoire.com/Unix/Awk.html",
      "kind": "docs",
      "source": "Bruce Barnett / Grymoire",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "awk(1p) Manual Page",
      "url": "https://man7.org/linux/man-pages/man1/awk.1p.html",
      "kind": "docs",
      "source": "man7.org / Linux man-pages",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "GAWK: Effective AWK Programming (official GNU PDF)",
      "url": "https://www.gnu.org/software/gawk/manual/gawk.pdf",
      "kind": "pdf",
      "source": "GNU project",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Regular Expressions": [
    {
      "title": "Regular Expressions — MDN Web Docs",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
      "kind": "docs",
      "source": "MDN / Mozilla",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PCRE2 Syntax Documentation",
      "url": "https://www.pcre.org/current/doc/html/pcre2syntax.html",
      "kind": "docs",
      "source": "PCRE2 Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Regular Expressions Tutorial",
      "url": "https://www.regular-expressions.info/tutorial.html",
      "kind": "docs",
      "source": "Jan Goyvaerts / Regular-Expressions.info",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "RegExThursday (free PDF, author)",
      "url": "http://www.damiantgordon.com/RegExThursday/RegExThursday.pdf",
      "kind": "pdf",
      "source": "Damian Gordon (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Move": [
    {
      "title": "The Move Book",
      "url": "https://move-language.github.io/move/",
      "kind": "book",
      "source": "Move Language",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Move Introduction",
      "url": "https://move-language.github.io/move/introduction.html",
      "kind": "docs",
      "source": "Move Language",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Modules and Scripts",
      "url": "https://move-language.github.io/move/modules-and-scripts.html",
      "kind": "docs",
      "source": "Move Language",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Move on Aptos Book",
      "url": "https://aptos-labs.github.io/move-book/introduction.html",
      "kind": "book",
      "source": "Aptos Labs",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Move: A Language With Programmable Resources (whitepaper PDF)",
      "url": "https://developers.diem.com/papers/diem-move-a-language-with-programmable-resources/2020-05-26.pdf",
      "kind": "pdf",
      "source": "Diem Association",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Vyper": [
    {
      "title": "Vyper Documentation",
      "url": "https://docs.vyperlang.org/en/stable/",
      "kind": "docs",
      "source": "Vyper",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Vyper by Example",
      "url": "https://docs.vyperlang.org/en/stable/vyper-by-example.html",
      "kind": "docs",
      "source": "Vyper",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Structure of a Contract",
      "url": "https://docs.vyperlang.org/en/stable/structure-of-a-contract.html",
      "kind": "docs",
      "source": "Vyper",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Vyper Documentation (PDF)",
      "url": "https://docs.vyperlang.org/_/downloads/en/stable/pdf/",
      "kind": "pdf",
      "source": "Vyper / Read the Docs",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Cairo": [
    {
      "title": "The Cairo Programming Language (Cairo Book)",
      "url": "https://book.cairo-lang.org/",
      "kind": "book",
      "source": "Starknet / Cairo Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Hello, Cairo",
      "url": "https://www.cairo-lang.org/docs/hello_cairo/index.html",
      "kind": "docs",
      "source": "StarkWare",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Cairo Documentation",
      "url": "https://www.cairo-lang.org/docs/",
      "kind": "docs",
      "source": "StarkWare",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Starknet Documentation",
      "url": "https://docs.starknet.io/",
      "kind": "docs",
      "source": "Starknet",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Noir": [
    {
      "title": "Noir Documentation",
      "url": "https://noir-lang.org/docs/",
      "kind": "docs",
      "source": "Aztec / Noir",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Getting Started Manually",
      "url": "https://noir-lang.org/docs/getting_started_manually",
      "kind": "docs",
      "source": "Aztec / Noir",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Thinking in Circuits",
      "url": "https://noir-lang.org/docs/guides/thinking_in_circuits",
      "kind": "docs",
      "source": "Aztec / Noir",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Gleam": [
    {
      "title": "Gleam Language Tour",
      "url": "https://tour.gleam.run/",
      "kind": "docs",
      "source": "Gleam",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Gleam Documentation",
      "url": "https://gleam.run/documentation/",
      "kind": "docs",
      "source": "Gleam",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Writing Gleam",
      "url": "https://gleam.run/writing-gleam/",
      "kind": "docs",
      "source": "Gleam",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Gleam Standard Library",
      "url": "https://hexdocs.pm/gleam_stdlib/",
      "kind": "docs",
      "source": "Gleam / HexDocs",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Odin": [
    {
      "title": "Odin Language Overview",
      "url": "https://odin-lang.org/docs/overview/",
      "kind": "docs",
      "source": "Odin",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Odin Documentation",
      "url": "https://odin-lang.org/docs/",
      "kind": "docs",
      "source": "Odin",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Odin Packages",
      "url": "https://odin-lang.org/docs/packages/",
      "kind": "docs",
      "source": "Odin",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Odin Examples",
      "url": "https://github.com/odin-lang/examples",
      "kind": "docs",
      "source": "Odin (GitHub)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "V": [
    {
      "title": "V Documentation",
      "url": "https://docs.vlang.io/",
      "kind": "docs",
      "source": "V Language",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Getting Started with V",
      "url": "https://docs.vlang.io/getting-started.html",
      "kind": "docs",
      "source": "V Language",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "V Types",
      "url": "https://docs.vlang.io/v-types.html",
      "kind": "docs",
      "source": "V Language",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "V Functions",
      "url": "https://docs.vlang.io/functions.html",
      "kind": "docs",
      "source": "V Language",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Carbon": [
    {
      "title": "Carbon Documentation",
      "url": "https://docs.carbon-lang.dev/",
      "kind": "docs",
      "source": "Carbon Language",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Carbon README / Roadmap",
      "url": "https://github.com/carbon-language/carbon-lang/blob/trunk/README.md",
      "kind": "docs",
      "source": "Carbon Language (GitHub)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Carbon Design Documents",
      "url": "https://github.com/carbon-language/carbon-lang/blob/trunk/docs/design/README.md",
      "kind": "docs",
      "source": "Carbon Language (GitHub)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Mojo": [
    {
      "title": "Mojo Manual",
      "url": "https://docs.modular.com/mojo/manual/",
      "kind": "docs",
      "source": "Modular",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Get Started with Mojo",
      "url": "https://docs.modular.com/mojo/manual/get-started/",
      "kind": "docs",
      "source": "Modular",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Mojo Language Basics",
      "url": "https://mojolang.org/docs/manual/basics/",
      "kind": "docs",
      "source": "Modular",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Mojo Standard Library",
      "url": "https://docs.modular.com/mojo/stdlib/",
      "kind": "docs",
      "source": "Modular",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Elm": [
    {
      "title": "An Introduction to Elm (Official Guide)",
      "url": "https://guide.elm-lang.org/",
      "kind": "book",
      "source": "Elm",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Elm Architecture",
      "url": "https://guide.elm-lang.org/architecture/",
      "kind": "docs",
      "source": "Elm",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Elm Types",
      "url": "https://guide.elm-lang.org/types/",
      "kind": "docs",
      "source": "Elm",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Elm Packages",
      "url": "https://package.elm-lang.org/",
      "kind": "docs",
      "source": "Elm",
      "language": "English",
      "level": "advanced"
    }
  ],
  "ReScript": [
    {
      "title": "ReScript Language Manual: Introduction",
      "url": "https://rescript-lang.org/docs/manual/introduction/",
      "kind": "docs",
      "source": "ReScript",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ReScript Manual Overview",
      "url": "https://rescript-lang.org/docs/manual/overview",
      "kind": "docs",
      "source": "ReScript",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ReScript Standard Library API",
      "url": "https://rescript-lang.org/docs/manual/api/stdlib",
      "kind": "docs",
      "source": "ReScript",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "ReScript React Introduction",
      "url": "https://rescript-lang.org/docs/react/latest/introduction",
      "kind": "docs",
      "source": "ReScript",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "PureScript": [
    {
      "title": "PureScript by Example (Book)",
      "url": "https://book.purescript.org/",
      "kind": "book",
      "source": "PureScript Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PureScript Documentation Repository",
      "url": "https://github.com/purescript/documentation",
      "kind": "docs",
      "source": "PureScript (GitHub)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Pursuit (Package Documentation)",
      "url": "https://pursuit.purescript.org/",
      "kind": "docs",
      "source": "PureScript",
      "language": "English",
      "level": "advanced"
    }
  ],
  "ClojureScript": [
    {
      "title": "ClojureScript Official Site",
      "url": "https://clojurescript.org/",
      "kind": "docs",
      "source": "ClojureScript",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ClojureScript Quick Start",
      "url": "https://clojurescript.org/guides/quick-start",
      "kind": "docs",
      "source": "ClojureScript",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ClojureScript Reference Documentation",
      "url": "https://clojurescript.org/reference/documentation",
      "kind": "docs",
      "source": "ClojureScript",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Racket": [
    {
      "title": "Quick: An Introduction to Racket",
      "url": "https://docs.racket-lang.org/quick/",
      "kind": "docs",
      "source": "Racket",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "How to Design Programs, Second Edition",
      "url": "https://htdp.org/2026-5-28/Book/index.html",
      "kind": "book",
      "source": "HtDP Authors / MIT Press",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Racket Guide",
      "url": "https://docs.racket-lang.org/guide/",
      "kind": "docs",
      "source": "Racket",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Racket Reference",
      "url": "https://docs.racket-lang.org/reference/",
      "kind": "docs",
      "source": "Racket",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Common Lisp": [
    {
      "title": "Common Lisp Official Site",
      "url": "https://lisp-lang.org/",
      "kind": "docs",
      "source": "Common Lisp Community",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Common Lisp Cookbook",
      "url": "https://lispcookbook.github.io/cl-cookbook/",
      "kind": "book",
      "source": "Common Lisp Community",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Common Lisp the Language, 2nd Edition",
      "url": "https://www.cs.cmu.edu/Groups/AI/html/cltl/cltl2.html",
      "kind": "book",
      "source": "Guy L. Steele Jr. / Carnegie Mellon University",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Standard ML": [
    {
      "title": "Standard ML Family",
      "url": "https://smlfamily.github.io/",
      "kind": "docs",
      "source": "SML Family",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming in Standard ML (PDF)",
      "url": "https://www.cs.cmu.edu/~rwh/isml/book.pdf",
      "kind": "pdf",
      "source": "Robert Harper / Carnegie Mellon University",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Standard ML Basis Library",
      "url": "https://smlfamily.github.io/Basis/",
      "kind": "docs",
      "source": "SML Family",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Idris": [
    {
      "title": "Idris 2 Documentation",
      "url": "https://idris2.readthedocs.io/en/latest/",
      "kind": "docs",
      "source": "Idris / Read the Docs",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Idris 2 Tutorial",
      "url": "https://idris2.readthedocs.io/en/latest/tutorial/index.html",
      "kind": "docs",
      "source": "Idris / Read the Docs",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Idris Tutorial (PDF, Idris 1)",
      "url": "https://docs.idris-lang.org/_/downloads/en/stable/pdf/",
      "kind": "pdf",
      "source": "Idris Community / Read the Docs",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Type-Driven Development with Idris (Tutorial)",
      "url": "https://idris2.readthedocs.io/en/latest/typedd/typedd.html",
      "kind": "docs",
      "source": "Idris / Read the Docs",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Agda": [
    {
      "title": "Agda Documentation",
      "url": "https://agda.readthedocs.io/en/latest/",
      "kind": "docs",
      "source": "Agda / Read the Docs",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Programming Language Foundations in Agda",
      "url": "https://plfa.github.io/",
      "kind": "book",
      "source": "PLFA Authors",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Agda Documentation (PDF)",
      "url": "https://agda.readthedocs.io/_/downloads/en/latest/pdf/",
      "kind": "pdf",
      "source": "Agda / Read the Docs",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Agda Language Reference",
      "url": "https://agda.readthedocs.io/en/latest/language/index.html",
      "kind": "docs",
      "source": "Agda / Read the Docs",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Lean": [
    {
      "title": "Functional Programming in Lean",
      "url": "https://leanprover.github.io/functional_programming_in_lean/",
      "kind": "book",
      "source": "Lean Prover",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Theorem Proving in Lean 4",
      "url": "https://leanprover.github.io/theorem_proving_in_lean4/",
      "kind": "book",
      "source": "Lean Prover",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Mathematics in Lean (PDF)",
      "url": "https://leanprover-community.github.io/mathematics_in_lean/mathematics_in_lean.pdf",
      "kind": "pdf",
      "source": "Lean Community",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Rocq": [
    {
      "title": "Rocq Documentation",
      "url": "https://rocq-prover.org/docs",
      "kind": "docs",
      "source": "Rocq Prover",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Software Foundations",
      "url": "https://softwarefoundations.cis.upenn.edu/",
      "kind": "book",
      "source": "University of Pennsylvania",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Rocq 9.1.0 Reference Manual (PDF)",
      "url": "https://github.com/rocq-prover/rocq/releases/download/V9.1.0/rocq-9.1.0-reference-manual.pdf",
      "kind": "pdf",
      "source": "Rocq Prover (GitHub release)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Forth": [
    {
      "title": "Starting Forth (PDF)",
      "url": "https://www.forth.com/wp-content/uploads/2018/01/Starting-FORTH.pdf",
      "kind": "pdf",
      "source": "FORTH, Inc.",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Starting Forth (online)",
      "url": "https://www.forth.com/starting-forth/",
      "kind": "book",
      "source": "FORTH, Inc.",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Forth Standard: Introduction",
      "url": "https://forth-standard.org/standard/intro",
      "kind": "docs",
      "source": "Forth Standard",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Forth Standard: Words",
      "url": "https://forth-standard.org/standard/words",
      "kind": "docs",
      "source": "Forth Standard",
      "language": "English",
      "level": "advanced"
    }
  ],
  "APL": [
    {
      "title": "Mastering Dyalog APL (PDF)",
      "url": "https://www.dyalog.com/uploads/documents/MasteringDyalogAPL.pdf",
      "kind": "pdf",
      "source": "Dyalog Ltd",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Dyalog APL Documentation",
      "url": "https://docs.dyalog.com/",
      "kind": "docs",
      "source": "Dyalog Ltd",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "J": [
    {
      "title": "J Primer",
      "url": "https://www.jsoftware.com/help/primer/contents.htm",
      "kind": "book",
      "source": "Jsoftware",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learning J",
      "url": "https://www.jsoftware.com/help/learning/contents.htm",
      "kind": "book",
      "source": "Jsoftware",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "J for C Programmers",
      "url": "https://www.jsoftware.com/help/jforc/contents.htm",
      "kind": "book",
      "source": "Jsoftware",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "J Dictionary",
      "url": "https://www.jsoftware.com/help/dictionary/contents.htm",
      "kind": "docs",
      "source": "Jsoftware",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Chapel": [
    {
      "title": "Chapel Documentation",
      "url": "https://chapel-lang.org/docs/",
      "kind": "docs",
      "source": "Chapel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Chapel Primers",
      "url": "https://chapel-lang.org/docs/primers/index.html",
      "kind": "docs",
      "source": "Chapel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Using Chapel",
      "url": "https://chapel-lang.org/docs/usingchapel/index.html",
      "kind": "docs",
      "source": "Chapel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Chapel Language Specification 1.20 (PDF)",
      "url": "https://chapel-lang.org/docs/1.20/_downloads/chapelLanguageSpec.pdf",
      "kind": "pdf",
      "source": "Chapel",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Haxe": [
    {
      "title": "Haxe Introduction",
      "url": "https://haxe.org/documentation/introduction/",
      "kind": "docs",
      "source": "Haxe Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Haxe Manual",
      "url": "https://haxe.org/manual/",
      "kind": "docs",
      "source": "Haxe Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Haxe Code Cookbook",
      "url": "https://code.haxe.org/",
      "kind": "docs",
      "source": "Haxe Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Haxe API Documentation",
      "url": "https://api.haxe.org/",
      "kind": "docs",
      "source": "Haxe Foundation",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Pony": [
    {
      "title": "Pony Tutorial",
      "url": "https://tutorial.ponylang.io/",
      "kind": "docs",
      "source": "Pony",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Pony",
      "url": "https://www.ponylang.io/learn/",
      "kind": "docs",
      "source": "Pony",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Pony Patterns",
      "url": "https://patterns.ponylang.io/",
      "kind": "docs",
      "source": "Pony",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Pony Standard Library",
      "url": "https://stdlib.ponylang.io/",
      "kind": "docs",
      "source": "Pony",
      "language": "English",
      "level": "advanced"
    }
  ],
  "BQN": [
    {
      "title": "BQN Tutorial",
      "url": "https://mlochbaum.github.io/BQN/tutorial/index.html",
      "kind": "docs",
      "source": "BQN",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "BQN Documentation",
      "url": "https://mlochbaum.github.io/BQN/doc/index.html",
      "kind": "docs",
      "source": "BQN",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "BQN Specification",
      "url": "https://mlochbaum.github.io/BQN/spec/index.html",
      "kind": "docs",
      "source": "BQN",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Koka": [
    {
      "title": "The Koka Book",
      "url": "https://koka-lang.github.io/koka/doc/book.html",
      "kind": "book",
      "source": "Koka",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Koka Documentation",
      "url": "https://koka-lang.github.io/koka/doc/index.html",
      "kind": "docs",
      "source": "Koka",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Roc": [
    {
      "title": "Roc Tutorial",
      "url": "https://www.roc-lang.org/tutorial",
      "kind": "docs",
      "source": "Roc",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Roc Examples",
      "url": "https://www.roc-lang.org/examples",
      "kind": "docs",
      "source": "Roc",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Roc Builtins Documentation",
      "url": "https://www.roc-lang.org/builtins",
      "kind": "docs",
      "source": "Roc",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Unison": [
    {
      "title": "Unison Documentation",
      "url": "https://www.unison-lang.org/docs/",
      "kind": "docs",
      "source": "Unison",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Unison Tour",
      "url": "https://www.unison-lang.org/docs/tour/",
      "kind": "docs",
      "source": "Unison",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Unison Language Reference",
      "url": "https://www.unison-lang.org/docs/language-reference/",
      "kind": "docs",
      "source": "Unison",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Grain": [
    {
      "title": "Grain Documentation",
      "url": "https://grain-lang.org/docs/",
      "kind": "docs",
      "source": "Grain",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Grain Guide: The Basics",
      "url": "https://grain-lang.org/docs/guide/basics",
      "kind": "docs",
      "source": "Grain",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Grain Guide: Functions",
      "url": "https://grain-lang.org/docs/guide/functions",
      "kind": "docs",
      "source": "Grain",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Janet": [
    {
      "title": "Janet Documentation",
      "url": "https://janet-lang.org/docs/index.html",
      "kind": "docs",
      "source": "Janet",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Janet for Mortals",
      "url": "https://janet.guide/",
      "kind": "book",
      "source": "Ian Henry (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Janet Syntax",
      "url": "https://janet-lang.org/docs/syntax.html",
      "kind": "docs",
      "source": "Janet",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Janet API Documentation",
      "url": "https://janet-lang.org/api/index.html",
      "kind": "docs",
      "source": "Janet",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Fennel": [
    {
      "title": "Fennel Tutorial",
      "url": "https://fennel-lang.org/tutorial",
      "kind": "docs",
      "source": "Fennel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Fennel Reference",
      "url": "https://fennel-lang.org/reference",
      "kind": "docs",
      "source": "Fennel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Fennel Macros",
      "url": "https://fennel-lang.org/macros",
      "kind": "docs",
      "source": "Fennel",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Smalltalk": [
    {
      "title": "Pharo Documentation",
      "url": "https://pharo.org/documentation",
      "kind": "docs",
      "source": "Pharo",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Pharo 9 by Example (PDF)",
      "url": "https://books.pharo.org/pharo-by-example9/pdf/2022-03-26-index.pdf",
      "kind": "pdf",
      "source": "Square Bracket Associates / Pharo",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Pharo by Example (online)",
      "url": "https://books.pharo.org/pharo-by-example/",
      "kind": "book",
      "source": "Square Bracket Associates / Pharo",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Deep into Pharo",
      "url": "https://books.pharo.org/deep-into-pharo/",
      "kind": "book",
      "source": "Square Bracket Associates / Pharo",
      "language": "English",
      "level": "advanced"
    }
  ],
  "React": [
    {
      "title": "React — Learn React",
      "url": "https://react.dev/learn",
      "kind": "docs",
      "source": "React (Meta)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "React API Reference",
      "url": "https://react.dev/reference/react",
      "kind": "docs",
      "source": "React (Meta)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "React Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/react-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The React Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/react-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "React Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/react-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion Succinctly",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "React Quickly — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/8/a0478be-59b7-46f4-8d09-304abf3b798f/chapter%201%20sample.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "React Quickly — Sample Chapter 12",
      "url": "https://manning-content.s3.amazonaws.com/download/a/fe85960-3024-456e-9d78-b11a691c280c/chapter%2012%20sample.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Complete Developer — Sample Chapter 4: React",
      "url": "https://nostarch.com/download/TheCompleteDeveloper_chapter4.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Isomorphic Web Applications — Sample Chapter 6",
      "url": "https://manning-content.s3.amazonaws.com/download/3/ad19200-3308-49da-b808-4b8159ac1150/SampleChapter-06.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Next.js": [
    {
      "title": "Next.js Documentation",
      "url": "https://nextjs.org/docs",
      "kind": "docs",
      "source": "Vercel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn Next.js (official course)",
      "url": "https://nextjs.org/learn",
      "kind": "docs",
      "source": "Vercel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Next.js App Router Guide",
      "url": "https://nextjs.org/docs/app",
      "kind": "docs",
      "source": "Vercel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Next.js Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/nextjs-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Next.js Pages Router Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/nextjs-pages-router-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Next.js in Action — Sample Chapter",
      "url": "https://leanpub.com/nextjsinaction/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Next.js – The Comprehensive Guide — Sample Chapter",
      "url": "https://leanpub.com/comprehensive-nextjs-guide/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Angular": [
    {
      "title": "Angular Documentation",
      "url": "https://angular.dev/",
      "kind": "docs",
      "source": "Google / Angular",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn Angular (official tutorial)",
      "url": "https://angular.dev/tutorials/learn-angular",
      "kind": "docs",
      "source": "Google / Angular",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Angular Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/angular-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Angular Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/angular-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion Succinctly",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Vue.js": [
    {
      "title": "Vue.js Guide",
      "url": "https://vuejs.org/guide/introduction.html",
      "kind": "docs",
      "source": "Vue.js",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Vue.js Tutorial",
      "url": "https://vuejs.org/tutorial/",
      "kind": "docs",
      "source": "Vue.js",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Vue 3 Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/vue3-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Vue Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/vue-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Vue 3 Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/vue3-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion Succinctly",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Nuxt": [
    {
      "title": "Nuxt Documentation",
      "url": "https://nuxt.com/docs",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Nuxt — Get Started / Introduction",
      "url": "https://nuxt.com/docs/getting-started/introduction",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Nuxt Examples",
      "url": "https://nuxt.com/docs/examples/hello-world",
      "kind": "docs",
      "source": "Nuxt",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Svelte": [
    {
      "title": "Svelte Documentation",
      "url": "https://svelte.dev/docs/svelte/overview",
      "kind": "docs",
      "source": "Svelte",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Svelte Tutorial",
      "url": "https://svelte.dev/tutorial/svelte/welcome-to-svelte",
      "kind": "docs",
      "source": "Svelte",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Svelte Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/svelte-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Svelte Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/svelte-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Node.js": [
    {
      "title": "Node.js — Learn",
      "url": "https://nodejs.org/en/learn",
      "kind": "docs",
      "source": "Node.js / OpenJS Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Node.js API Documentation",
      "url": "https://nodejs.org/docs/latest/api/",
      "kind": "docs",
      "source": "Node.js / OpenJS Foundation",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Node.js Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/nodejs",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Node.js Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/node-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Node.js Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/nodejs-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion Succinctly",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "How To Code in Node.js (free PDF)",
      "url": "https://assets.digitalocean.com/books/how-to-code-in-nodejs.pdf",
      "kind": "pdf",
      "source": "DigitalOcean",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Node.js in Practice — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/2/054e88b-0910-4aef-ace2-5d73015c53b6/NodejsinPractice_CH01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Node.js in Practice — Sample Chapter 4",
      "url": "https://manning-content.s3.amazonaws.com/download/7/15a8757-b0a9-41e5-a069-23219f6341e0/NodejsinPractice_CH04.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Express.js": [
    {
      "title": "Express — Getting Started",
      "url": "https://expressjs.com/en/starter/installing.html",
      "kind": "docs",
      "source": "Express / OpenJS Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Express Guide — Routing",
      "url": "https://expressjs.com/en/guide/routing.html",
      "kind": "docs",
      "source": "Express / OpenJS Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MDN — Express/Node introduction",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Express Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/express-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Django": [
    {
      "title": "Django Documentation",
      "url": "https://docs.djangoproject.com/en/stable/",
      "kind": "docs",
      "source": "Django Software Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Django Tutorial — Writing your first Django app",
      "url": "https://docs.djangoproject.com/en/stable/intro/tutorial01/",
      "kind": "docs",
      "source": "Django Software Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Django Documentation (official PDF, via Read the Docs)",
      "url": "https://django.readthedocs.io/_/downloads/en/stable/pdf/",
      "kind": "pdf",
      "source": "Django / Read the Docs",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Flask": [
    {
      "title": "Flask Documentation",
      "url": "https://flask.palletsprojects.com/en/stable/",
      "kind": "docs",
      "source": "Pallets",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Flask Quickstart",
      "url": "https://flask.palletsprojects.com/en/stable/quickstart/",
      "kind": "docs",
      "source": "Pallets",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Explore Flask (free book, PDF via Read the Docs)",
      "url": "https://media.readthedocs.org/pdf/exploreflask/latest/exploreflask.pdf",
      "kind": "pdf",
      "source": "Explore Flask / Read the Docs",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "FastAPI": [
    {
      "title": "FastAPI Documentation",
      "url": "https://fastapi.tiangolo.com/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "FastAPI Tutorial — User Guide",
      "url": "https://fastapi.tiangolo.com/tutorial/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "FastAPI — Learn / Resources",
      "url": "https://fastapi.tiangolo.com/learn/",
      "kind": "docs",
      "source": "FastAPI",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Web Development with FastAPI — Sample Chapter",
      "url": "https://leanpub.com/webdevelopmentwithfastapi/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Laravel": [
    {
      "title": "Laravel Documentation",
      "url": "https://laravel.com/docs",
      "kind": "docs",
      "source": "Laravel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Laravel Bootcamp (official)",
      "url": "https://bootcamp.laravel.com/",
      "kind": "docs",
      "source": "Laravel",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Laravel Documentation — Routing",
      "url": "https://laravel.com/docs/routing",
      "kind": "docs",
      "source": "Laravel",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Laravel Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/laravel-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Spring Boot": [
    {
      "title": "Spring Boot Reference Documentation",
      "url": "https://docs.spring.io/spring-boot/index.html",
      "kind": "docs",
      "source": "Spring / Broadcom",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Spring Guide — Building an Application with Spring Boot",
      "url": "https://spring.io/guides/gs/spring-boot",
      "kind": "docs",
      "source": "Spring / Broadcom",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Spring Boot Reference Documentation 2.4.6 (official PDF; older version)",
      "url": "https://docs.spring.io/spring-boot/docs/2.4.6/reference/pdf/spring-boot-reference.pdf",
      "kind": "pdf",
      "source": "Spring",
      "language": "English",
      "level": "advanced"
    }
  ],
  "ASP.NET Core": [
    {
      "title": "ASP.NET Core Documentation",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": ".NET Application Architecture Guides (free ebooks)",
      "url": "https://dotnet.microsoft.com/en-us/learn/dotnet/architecture-guides",
      "kind": "docs",
      "source": "Microsoft",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "ASP.NET Core Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/asp-net-core-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ASP.NET Core Succinctly (free ebook PDF)",
      "url": "https://static.boldsign.com/assets/free-ebooks/asp-net-core-succinctly.pdf",
      "kind": "pdf",
      "source": "Syncfusion Succinctly",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Architecting Modern Web Applications with ASP.NET Core and Azure (official PDF)",
      "url": "https://github.com/dotnet-architecture/eBooks/raw/main/current/architecting-modern-web-apps-azure/Architecting-Modern-Web-Applications-with-ASP.NET-Core-and-Azure.pdf",
      "kind": "pdf",
      "source": "Microsoft / dotnet-architecture",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Ruby on Rails": [
    {
      "title": "Ruby on Rails Guides",
      "url": "https://guides.rubyonrails.org/",
      "kind": "docs",
      "source": "Ruby on Rails",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Getting Started with Rails",
      "url": "https://guides.rubyonrails.org/getting_started.html",
      "kind": "docs",
      "source": "Ruby on Rails",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ruby on Rails Tutorial (free online book)",
      "url": "https://www.railstutorial.org/book",
      "kind": "book",
      "source": "Michael Hartl / Learn Enough",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Rails 4 in Action — Sample Chapter 1: Ruby on Rails, the Framework",
      "url": "https://manning-content.s3.amazonaws.com/download/d/5c8f834-67f8-4ed7-9975-87466cc9cd77/CHAPTER%201%20SAMPLE.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Rails 4 in Action — Sample Chapter 2: Testing Saves Your Bacon",
      "url": "https://manning-content.s3.amazonaws.com/download/6/7f47921-8726-4821-bfad-e1874fe2aa4b/CHAPTER%202%20SAMPLE.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Everyday Rails Testing with RSpec — Sample Chapter",
      "url": "https://leanpub.com/everydayrailsrspec/sample.pdf",
      "kind": "pdf",
      "source": "Leanpub (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "WordPress": [
    {
      "title": "WordPress Documentation",
      "url": "https://wordpress.org/documentation/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "WordPress Developer Resources",
      "url": "https://developer.wordpress.org/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn WordPress (official courses)",
      "url": "https://learn.wordpress.org/",
      "kind": "docs",
      "source": "WordPress.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Ultimate Guide to Securing Client Sites (free ebook PDF)",
      "url": "https://kinsta.com/wp-content/uploads/2020/05/KINSTA_EBOOK_EN_THE_ULTIMATE_GUIDE_TO_SECURING_CLIENT_SITES.pdf",
      "kind": "pdf",
      "source": "Kinsta",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "How to Speed Up Your WordPress Site (Kinsta ebook PDF)",
      "url": "https://kinsta.com/se/wp-content/uploads/sites/9/2020/03/kinsta-en-how-to-speed-up-your-wordpress-site.pdf",
      "kind": "pdf",
      "source": "Kinsta (publisher)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Ultimate Guide to Managing 25+ WordPress Sites (ebook PDF)",
      "url": "https://wpengine.com/wp-content/uploads/2024/09/WPE-EBK-Managing-25-Sites.pdf",
      "kind": "pdf",
      "source": "WP Engine (publisher)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Shopify": [
    {
      "title": "Shopify Developer Documentation",
      "url": "https://shopify.dev/docs",
      "kind": "docs",
      "source": "Shopify",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Shopify — Build Apps Documentation",
      "url": "https://shopify.dev/docs/apps/build",
      "kind": "docs",
      "source": "Shopify",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Shopify Academy",
      "url": "https://www.shopify.com/academy",
      "kind": "docs",
      "source": "Shopify",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Tailwind CSS": [
    {
      "title": "Tailwind CSS Documentation",
      "url": "https://tailwindcss.com/docs",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Tailwind CSS — Installation",
      "url": "https://tailwindcss.com/docs/installation",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Tailwind CSS — Utility-First Fundamentals",
      "url": "https://tailwindcss.com/docs/styling-with-utility-classes",
      "kind": "docs",
      "source": "Tailwind Labs",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Tailwind CSS Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/tailwind-css-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Bootstrap": [
    {
      "title": "Bootstrap Documentation",
      "url": "https://getbootstrap.com/docs/5.3/getting-started/introduction/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Bootstrap Examples",
      "url": "https://getbootstrap.com/docs/5.3/examples/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Bootstrap — Layout / Grid System",
      "url": "https://getbootstrap.com/docs/5.3/layout/grid/",
      "kind": "docs",
      "source": "Bootstrap",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "jQuery": [
    {
      "title": "jQuery API Documentation",
      "url": "https://api.jquery.com/",
      "kind": "docs",
      "source": "jQuery / OpenJS Foundation",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "jQuery Learning Center",
      "url": "https://learn.jquery.com/",
      "kind": "docs",
      "source": "jQuery / OpenJS Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "jQuery Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/jquery",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "jQuery Fundamentals (free PDF, CC BY-SA)",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2d/JQuery_Fundamentals.pdf",
      "kind": "pdf",
      "source": "Rebecca Murphey (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Redux": [
    {
      "title": "Redux Documentation",
      "url": "https://redux.js.org/",
      "kind": "docs",
      "source": "Redux",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Redux Essentials Tutorial",
      "url": "https://redux.js.org/tutorials/essentials/part-1-overview-concepts",
      "kind": "docs",
      "source": "Redux",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Redux Toolkit Documentation",
      "url": "https://redux-toolkit.js.org/",
      "kind": "docs",
      "source": "Redux",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Redux in Action — Sample Chapter 1: Introducing Redux (publisher PDF)",
      "url": "https://manning-content.s3.amazonaws.com/download/9/9992206-ef4f-4c52-99f0-1b8f1738e874/sample_ch01_Garreau_Redux_May03.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "REST API": [
    {
      "title": "MDN — REST (Glossary)",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/REST",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Microsoft — Web API Design Best Practices",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Architectural Styles and the Design of Network-based Software Architectures (Fielding dissertation, PDF)",
      "url": "https://www.ics.uci.edu/~fielding/pubs/dissertation/fielding_dissertation.pdf",
      "kind": "pdf",
      "source": "Roy T. Fielding / UC Irvine",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Progressive Web Apps": [
    {
      "title": "web.dev — Learn PWA",
      "url": "https://web.dev/learn/pwa",
      "kind": "docs",
      "source": "Google (web.dev)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MDN — Progressive Web Apps",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps",
      "kind": "docs",
      "source": "MDN Web Docs (Mozilla)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "web.dev — Progressive Web Apps",
      "url": "https://web.dev/explore/progressive-web-apps",
      "kind": "docs",
      "source": "Google (web.dev)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Progressive Web Apps: The Future of the Mobile Web, Vol. 1 (free PDF)",
      "url": "https://assets.awwwards.com/assets/books/pwas-the-future-of-the-mobile-web.pdf",
      "kind": "pdf",
      "source": "Google & Awwwards",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PWA: The Superpowers of the Web and Native Apps Combined, Vol. 2 (free PDF)",
      "url": "https://assets.awwwards.com/assets/books/pwas-the-future-of-the-mobile-web-vol2.pdf",
      "kind": "pdf",
      "source": "Google & Awwards",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Flutter": [
    {
      "title": "Flutter Documentation",
      "url": "https://docs.flutter.dev/",
      "kind": "docs",
      "source": "Google / Flutter",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Flutter — Learn Flutter",
      "url": "https://docs.flutter.dev/get-started/learn-flutter",
      "kind": "docs",
      "source": "Google / Flutter",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Flutter Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/flutter-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Flutter in Action — Sample Chapter 1 (publisher PDF)",
      "url": "https://manning-content.s3.amazonaws.com/download/5/99a4efa-eddf-4e5d-b8fc-d0a999b0ad04/Windmill_FiA_MEAP_V04_ch1.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "React Native": [
    {
      "title": "React Native — Get Started",
      "url": "https://reactnative.dev/docs/getting-started",
      "kind": "docs",
      "source": "Meta / React Native",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "React Native — Components and APIs",
      "url": "https://reactnative.dev/docs/components-and-apis",
      "kind": "docs",
      "source": "Meta / React Native",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Expo Documentation",
      "url": "https://docs.expo.dev/",
      "kind": "docs",
      "source": "Expo",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "React Native in Action — Sample Chapter 1 (publisher PDF)",
      "url": "https://manning-content.s3.amazonaws.com/download/a/b410a16-4e64-4168-8b2c-909b3890129a/Dabit_RNiA_MEAP_v16_ch1.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Android Development": [
    {
      "title": "Android Developers — Guide",
      "url": "https://developer.android.com/guide",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Android Developers — Courses",
      "url": "https://developer.android.com/courses",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Android Programming Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/android",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    }
  ],
  "iOS Development": [
    {
      "title": "Apple Developer Documentation",
      "url": "https://developer.apple.com/documentation/",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Apple — Learn to Develop Apps",
      "url": "https://developer.apple.com/learn/",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Swift Programming Language (official book, online)",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "book",
      "source": "Swift.org / Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "iOS Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/ios-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Swift Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/swift-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Kotlin Multiplatform": [
    {
      "title": "Kotlin Multiplatform Documentation",
      "url": "https://kotlinlang.org/docs/multiplatform.html",
      "kind": "docs",
      "source": "Kotlin / JetBrains",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kotlin Multiplatform — Get Started",
      "url": "https://kotlinlang.org/docs/multiplatform-get-started.html",
      "kind": "docs",
      "source": "Kotlin / JetBrains",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English",
      "level": "advanced"
    }
  ],
  "SwiftUI": [
    {
      "title": "SwiftUI Documentation",
      "url": "https://developer.apple.com/documentation/swiftui",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Apple — Introducing SwiftUI Tutorial",
      "url": "https://developer.apple.com/tutorials/swiftui",
      "kind": "docs",
      "source": "Apple",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Swift Programming Language (official book, online)",
      "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
      "kind": "book",
      "source": "Swift.org / Apple",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The SwiftUI Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/books/swiftui-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Jetpack Compose": [
    {
      "title": "Jetpack Compose Documentation",
      "url": "https://developer.android.com/develop/ui/compose/documentation",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Jetpack Compose Course",
      "url": "https://developer.android.com/courses/jetpack-compose/course",
      "kind": "docs",
      "source": "Google (Android Developers)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kotlin Language Reference (official PDF)",
      "url": "https://kotlinlang.org/docs/kotlin-reference.pdf",
      "kind": "pdf",
      "source": "Kotlin / JetBrains",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Ionic": [
    {
      "title": "Ionic Framework Documentation",
      "url": "https://ionicframework.com/docs",
      "kind": "docs",
      "source": "Ionic",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Capacitor Documentation",
      "url": "https://capacitorjs.com/docs",
      "kind": "docs",
      "source": "Ionic / Capacitor",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Ionic Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/ionic-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ionic in Action — Sample Chapter 1: Introducing Ionic",
      "url": "https://manning-content.s3.amazonaws.com/download/b/f20ff2f-a395-4a43-9779-396c07bb9496/Sample-1.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ionic in Action — Sample Chapter 7: Advanced Techniques",
      "url": "https://manning-content.s3.amazonaws.com/download/9/d736426-0af4-4b16-8273-d04e5a79a2f3/Sample-7.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Artificial Intelligence": [
    {
      "title": "Artificial Intelligence: Foundations of Computational Agents, 3rd ed. (free online book)",
      "url": "https://artint.info/",
      "kind": "book",
      "source": "Poole & Mackworth (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MIT OpenCourseWare — Artificial Intelligence (6.034)",
      "url": "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/",
      "kind": "docs",
      "source": "MIT OpenCourseWare",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Quest for Artificial Intelligence (Nilsson, free PDF)",
      "url": "https://ai.stanford.edu/~nilsson/QAI/qai.pdf",
      "kind": "pdf",
      "source": "Nils J. Nilsson / Stanford",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Machine Learning": [
    {
      "title": "Google — Machine Learning Crash Course",
      "url": "https://developers.google.com/machine-learning/crash-course",
      "kind": "docs",
      "source": "Google",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "An Introduction to Statistical Learning (ISLR, free author PDF)",
      "url": "https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf",
      "kind": "pdf",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "An Introduction to Statistical Learning — book site / PDF downloads",
      "url": "https://www.statlearning.com/",
      "kind": "book",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Mathematics for Machine Learning (free PDF)",
      "url": "https://mml-book.github.io/book/mml-book.pdf",
      "kind": "pdf",
      "source": "Deisenroth, Faisal & Ong (authors)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Machine Learning Systems — Sample Chapter 4",
      "url": "https://manning-content.s3.amazonaws.com/download/3/aa6d597-80e7-450f-a5a9-e244b59246e5/Chapter4SAMPLE.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Art of Machine Learning — Sample Chapter 6",
      "url": "https://nostarch.com/download/ArtofML_ch6_sample.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Stanford CS229 Lecture Notes (PDF)",
      "url": "https://cs229.stanford.edu/notes2022fall/main_notes.pdf",
      "kind": "pdf",
      "source": "Stanford University",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Deep Learning": [
    {
      "title": "Dive into Deep Learning (free online book)",
      "url": "https://d2l.ai/",
      "kind": "book",
      "source": "Zhang, Lipton, Li & Smola (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Dive into Deep Learning (free PDF)",
      "url": "https://d2l.ai/d2l-en.pdf",
      "kind": "pdf",
      "source": "Zhang, Lipton, Li & Smola (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Deep Learning (Goodfellow, Bengio & Courville — free online book)",
      "url": "https://www.deeplearningbook.org/",
      "kind": "book",
      "source": "MIT Press / authors",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Understanding Deep Learning (free PDF, CC BY-NC-ND)",
      "url": "https://github.com/udlbook/udlbook/releases/download/v5.0.3/UnderstandingDeepLearning_02_09_26_C.pdf",
      "kind": "pdf",
      "source": "Simon J.D. Prince (author) / MIT Press",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Data Science": [
    {
      "title": "Python Data Science Handbook (free online book)",
      "url": "https://jakevdp.github.io/PythonDataScienceHandbook/",
      "kind": "book",
      "source": "Jake VanderPlas (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "R for Data Science, 2nd ed. (free online book)",
      "url": "https://r4ds.hadley.nz/",
      "kind": "book",
      "source": "Hadley Wickham et al. (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "An Introduction to Statistical Learning (ISLR, free author PDF)",
      "url": "https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf",
      "kind": "pdf",
      "source": "James, Witten, Hastie & Tibshirani (authors)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Think DSP: Digital Signal Processing in Python (free PDF)",
      "url": "https://greenteapress.com/thinkdsp/thinkdsp.pdf",
      "kind": "pdf",
      "source": "Allen Downey / Green Tea Press",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Think Complexity, 2nd Edition (free PDF)",
      "url": "https://greenteapress.com/thinkcomplexity2/thinkcomplexity2.pdf",
      "kind": "pdf",
      "source": "Allen Downey / Green Tea Press",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Foundations of Data Science (free PDF)",
      "url": "https://www.cs.cornell.edu/jeh/book.pdf",
      "kind": "pdf",
      "source": "Blum, Hopcroft & Kannan / Cornell University",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Data Analysis": [
    {
      "title": "Python for Data Analysis, 3rd ed. (free online book)",
      "url": "https://wesmckinney.com/book/",
      "kind": "book",
      "source": "Wes McKinney (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "pandas User Guide",
      "url": "https://pandas.pydata.org/docs/user_guide/index.html",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Think Stats, 2nd ed. (free PDF)",
      "url": "https://greenteapress.com/thinkstats2/thinkstats2.pdf",
      "kind": "pdf",
      "source": "Allen B. Downey / Green Tea Press",
      "language": "English",
      "level": "beginner"
    }
  ],
  "TensorFlow": [
    {
      "title": "TensorFlow Guide",
      "url": "https://www.tensorflow.org/guide",
      "kind": "docs",
      "source": "Google / TensorFlow",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "TensorFlow Tutorials",
      "url": "https://www.tensorflow.org/tutorials",
      "kind": "docs",
      "source": "Google / TensorFlow",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "TensorFlow: A System for Large-Scale Machine Learning (OSDI paper, PDF via arXiv)",
      "url": "https://arxiv.org/pdf/1603.04467",
      "kind": "pdf",
      "source": "TensorFlow team / arXiv",
      "language": "English",
      "level": "advanced"
    }
  ],
  "PyTorch": [
    {
      "title": "PyTorch Documentation",
      "url": "https://pytorch.org/docs/stable/",
      "kind": "docs",
      "source": "PyTorch",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PyTorch Tutorials",
      "url": "https://pytorch.org/tutorials/",
      "kind": "docs",
      "source": "PyTorch",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PyTorch: An Imperative Style, High-Performance Deep Learning Library (paper, PDF via arXiv)",
      "url": "https://arxiv.org/pdf/1912.01703",
      "kind": "pdf",
      "source": "PyTorch team / arXiv",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Pandas": [
    {
      "title": "pandas Documentation",
      "url": "https://pandas.pydata.org/docs/",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "pandas — Getting Started",
      "url": "https://pandas.pydata.org/docs/getting_started/index.html",
      "kind": "docs",
      "source": "pandas / PyData",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "pandas Cheat Sheet (official PDF)",
      "url": "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
      "kind": "pdf",
      "source": "pandas / PyData",
      "language": "English",
      "level": "beginner"
    }
  ],
  "NumPy": [
    {
      "title": "NumPy Documentation",
      "url": "https://numpy.org/doc/stable/",
      "kind": "docs",
      "source": "NumPy",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "NumPy — Learn",
      "url": "https://numpy.org/learn/",
      "kind": "docs",
      "source": "NumPy",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "NumPy User Guide (official PDF)",
      "url": "https://numpy.org/doc/stable/numpy-user.pdf",
      "kind": "pdf",
      "source": "NumPy",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Scikit-learn": [
    {
      "title": "scikit-learn Documentation",
      "url": "https://scikit-learn.org/stable/",
      "kind": "docs",
      "source": "scikit-learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "scikit-learn — Getting Started",
      "url": "https://scikit-learn.org/stable/getting_started.html",
      "kind": "docs",
      "source": "scikit-learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Scikit-learn: Machine Learning in Python (JMLR paper, PDF)",
      "url": "https://jmlr.org/papers/volume12/pedregosa11a/pedregosa11a.pdf",
      "kind": "pdf",
      "source": "Pedregosa et al. / JMLR",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Power BI": [
    {
      "title": "Power BI Documentation",
      "url": "https://learn.microsoft.com/en-us/power-bi/",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Microsoft Learn — Power BI Training",
      "url": "https://learn.microsoft.com/en-us/training/powerplatform/power-bi",
      "kind": "docs",
      "source": "Microsoft Learn",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Power BI Succinctly (free ebook)",
      "url": "https://www.syncfusion.com/succinctly-free-ebooks/power-bi-succinctly",
      "kind": "book",
      "source": "Syncfusion",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Choosing Charts for Data Visualization (Microsoft official PDF)",
      "url": "https://download.microsoft.com/download/3/7/5/375812B4-7874-4846-9C84-95FF6D09D109/ZerotoBeautiful_choosing_charts.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Using Data Visualization to Tell a Story (Microsoft official PDF)",
      "url": "https://download.microsoft.com/download/6/1/4/614F6DCC-9366-4B23-AF14-EC3FF3D86249/PBI%20Zero%202%20Beautiful_VisualStorytelling.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Tableau": [
    {
      "title": "Tableau Desktop Help",
      "url": "https://help.tableau.com/current/pro/desktop/en-us/default.htm",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Tableau Public — How-To Videos",
      "url": "https://public.tableau.com/app/learn/how-to-videos",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Tableau Desktop Help — Dashboards",
      "url": "https://help.tableau.com/current/pro/desktop/en-us/dashboards.htm",
      "kind": "docs",
      "source": "Tableau / Salesforce",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Visual Analysis Best Practices (official guidebook PDF)",
      "url": "https://www.tableau.com/sites/default/files/pages/visual_analysis_guidebook.pdf",
      "kind": "pdf",
      "source": "Tableau",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Microsoft Excel": [
    {
      "title": "Microsoft Excel Help & Learning",
      "url": "https://support.microsoft.com/en-us/excel",
      "kind": "docs",
      "source": "Microsoft Support",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Excel — Charts and Sparklines, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Create-a-chart.pdf",
      "kind": "pdf",
      "source": "Microsoft",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Excel — Using the IF Function, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Use-the-IF-function.pdf",
      "kind": "pdf",
      "source": "Microsoft",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Excel — Create a PivotTable, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Create-a-pivot-table.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Excel — Create a Table, Quick Reference Guide (official PDF)",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mcaps/documents/fy26/QRG-Create-a-table.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Big Data": [
    {
      "title": "Apache Hadoop Documentation",
      "url": "https://hadoop.apache.org/docs/stable/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Apache Spark Documentation",
      "url": "https://spark.apache.org/docs/latest/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Resilient Distributed Datasets (Spark, NSDI paper PDF)",
      "url": "https://www.usenix.org/system/files/conference/nsdi12/nsdi12-final138.pdf",
      "kind": "pdf",
      "source": "Zaharia et al. / USENIX",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Apache Kafka Documentation",
      "url": "https://kafka.apache.org/documentation/",
      "kind": "docs",
      "source": "Apache Software Foundation",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Git": [
    {
      "title": "Git Reference Documentation",
      "url": "https://git-scm.com/docs",
      "kind": "docs",
      "source": "git-scm.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Pro Git (2nd Edition) — online book",
      "url": "https://git-scm.com/book/en/v2",
      "kind": "book",
      "source": "git-scm.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Pro Git (2nd Edition) — PDF",
      "url": "https://github.com/progit/progit2/releases/download/2.1.444/progit.pdf",
      "kind": "pdf",
      "source": "github.com/progit",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Git Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/git-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Git in a Month of Lunches — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/1/12a809b-0216-46e2-812b-2f7cfb0b7a77/SampleCh-01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Git in a Month of Lunches — Sample Chapter 6",
      "url": "https://manning-content.s3.amazonaws.com/download/6/e786610-0b4c-4d79-b0d8-5665ab98e1ac/SampleCh-06.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "GitHub": [
    {
      "title": "GitHub Docs",
      "url": "https://docs.github.com/en",
      "kind": "docs",
      "source": "docs.github.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "GitHub Skills",
      "url": "https://skills.github.com/",
      "kind": "docs",
      "source": "skills.github.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "GitHub Git Cheat Sheet (PDF)",
      "url": "https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf",
      "kind": "pdf",
      "source": "github.github.com",
      "language": "English",
      "level": "beginner"
    }
  ],
  "GitLab": [
    {
      "title": "GitLab Documentation",
      "url": "https://docs.gitlab.com/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "GitLab CI/CD Documentation",
      "url": "https://docs.gitlab.com/ci/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Get Started with GitLab",
      "url": "https://docs.gitlab.com/user/get_started/",
      "kind": "docs",
      "source": "docs.gitlab.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "A Beginner's Guide to GitOps (PDF)",
      "url": "https://cdn.pathfactory.com/assets/preprocessed/10519/e0084210-b2ba-47d7-b65f-fa0eb0a2ca3a/e0084210-b2ba-47d7-b65f-fa0eb0a2ca3a.pdf",
      "kind": "pdf",
      "source": "GitLab",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Docker": [
    {
      "title": "Docker Documentation",
      "url": "https://docs.docker.com/",
      "kind": "docs",
      "source": "docs.docker.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Docker Get Started",
      "url": "https://docs.docker.com/get-started/",
      "kind": "docs",
      "source": "docs.docker.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Docker CLI Cheat Sheet (PDF)",
      "url": "https://docs-labs.docker.com/get-started/docker_cheatsheet.pdf",
      "kind": "pdf",
      "source": "docs-labs.docker.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Docker Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/docker-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Docker for Rails Developers — Sample Chapter: Introduction",
      "url": "https://media.pragprog.com/titles/ridocker/intro.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Docker for Rails Developers — Sample Chapter: Defining Our First Custom Image",
      "url": "https://media.pragprog.com/titles/ridocker/define.pdf",
      "kind": "pdf",
      "source": "Pragmatic Bookshelf (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Accelerate Modernization with Docker (official white paper PDF)",
      "url": "https://www.docker.com/static/accelerate-modernization-with-docker-white-paper.pdf",
      "kind": "pdf",
      "source": "Docker (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "NIST SP 800-190: Application Container Security Guide (official PDF)",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf",
      "kind": "pdf",
      "source": "NIST (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Kubernetes": [
    {
      "title": "Kubernetes Documentation",
      "url": "https://kubernetes.io/docs/home/",
      "kind": "docs",
      "source": "kubernetes.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kubernetes Tutorials",
      "url": "https://kubernetes.io/docs/tutorials/",
      "kind": "docs",
      "source": "kubernetes.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Introduction to Kubernetes RBAC (PDF)",
      "url": "https://www.cncf.io/wp-content/uploads/2020/08/2020_04_Introduction-to-Kubernetes-RBAC.pdf",
      "kind": "pdf",
      "source": "cncf.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Cloud Native 2024 (CNCF report PDF)",
      "url": "https://www.cncf.io/wp-content/uploads/2025/04/cncf_annual_survey24_031225a.pdf",
      "kind": "pdf",
      "source": "Cloud Native Computing Foundation (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Kubernetes Project Journey Report (CNCF report PDF)",
      "url": "https://www.cncf.io/wp-content/uploads/2020/08/CNCF_Kubernetes_Project_Journey_Report.pdf",
      "kind": "pdf",
      "source": "Cloud Native Computing Foundation (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Linux": [
    {
      "title": "Linux Kernel Documentation",
      "url": "https://www.kernel.org/doc/html/latest/",
      "kind": "docs",
      "source": "kernel.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Introduction to Linux (PDF)",
      "url": "https://tldp.org/LDP/intro-linux/intro-linux.pdf",
      "kind": "pdf",
      "source": "tldp.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Linux Command Line (book)",
      "url": "https://linuxcommand.org/tlcl.php",
      "kind": "book",
      "source": "linuxcommand.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ubuntu Tutorials",
      "url": "https://ubuntu.com/tutorials",
      "kind": "docs",
      "source": "ubuntu.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Linux System Administrators' Guide (free PDF)",
      "url": "https://tldp.org/LDP/sag/sag.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Linux Filesystem Hierarchy (free PDF)",
      "url": "https://tldp.org/LDP/Linux-Filesystem-Hierarchy/Linux-Filesystem-Hierarchy.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Linux Network Administrator's Guide (free PDF)",
      "url": "https://tldp.org/LDP/nag2/nag2.pdf",
      "kind": "pdf",
      "source": "The Linux Documentation Project",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Introduction to System Programming in Linux — Sample Chapter 9",
      "url": "https://nostarch.com/download/samples/SystemProgrammingLinux_Chapter9.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "AWS": [
    {
      "title": "AWS Documentation",
      "url": "https://docs.aws.amazon.com/",
      "kind": "docs",
      "source": "docs.aws.amazon.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "AWS Training and Certification",
      "url": "https://aws.amazon.com/training/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Overview of Amazon Web Services (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "AWS Well-Architected Framework: Security Pillar (official PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/security-pillar/wellarchitected-security-pillar.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "AWS Well-Architected Framework: Reliability Pillar (official PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/reliability-pillar/wellarchitected-reliability-pillar.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "AWS Well-Architected Framework: Cost Optimization Pillar (official PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/cost-optimization-pillar/wellarchitected-cost-optimization-pillar.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Introduction to AWS Security (official whitepaper PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/introduction-aws-security/introduction-aws-security.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Microsoft Azure": [
    {
      "title": "Microsoft Azure Documentation",
      "url": "https://learn.microsoft.com/en-us/azure/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Microsoft Learn — Azure Training",
      "url": "https://learn.microsoft.com/en-us/training/azure/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Developer's Guide to Microsoft Azure (PDF)",
      "url": "https://download.microsoft.com/download/2/c/f/2cf7401a-b9d7-4828-917d-199e0896bfe5/azure_developer_guide_ebook.pdf",
      "kind": "pdf",
      "source": "download.microsoft.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The Developer's Guide to Azure (Microsoft free ebook PDF)",
      "url": "https://download.microsoft.com/download/6/2/B/62BAD6F5-2689-49AD-B0DA-49E50F4CF0F9/Azure_Developer_Guide_eBook_en-CA.pdf",
      "kind": "pdf",
      "source": "Microsoft (official)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Google Cloud": [
    {
      "title": "Google Cloud Documentation",
      "url": "https://cloud.google.com/docs",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Google Cloud Training",
      "url": "https://cloud.google.com/training",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Google Cloud Architecture Framework",
      "url": "https://cloud.google.com/architecture/framework",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Guide to Google Cloud Databases (official PDF)",
      "url": "https://services.google.com/fh/files/misc/guide_to_google_cloud_databases.pdf",
      "kind": "pdf",
      "source": "Google",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "A Practical Guide to Cloud Migration (free PDF)",
      "url": "https://sre.google/static/pdf/practical-guide-to-cloud-migration.pdf",
      "kind": "pdf",
      "source": "Google SRE / O'Reilly",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Firebase": [
    {
      "title": "Firebase Documentation",
      "url": "https://firebase.google.com/docs",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Firebase Guides",
      "url": "https://firebase.google.com/docs/guides",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Add Firebase to Your Web App",
      "url": "https://firebase.google.com/docs/web/setup",
      "kind": "docs",
      "source": "firebase.google.com",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "MySQL": [
    {
      "title": "MySQL Documentation",
      "url": "https://dev.mysql.com/doc/",
      "kind": "docs",
      "source": "dev.mysql.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MySQL 8.4 Reference Manual (PDF)",
      "url": "https://downloads.mysql.com/docs/refman-8.4-en.pdf",
      "kind": "pdf",
      "source": "downloads.mysql.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "MySQL 8.4 Reference Manual (Oracle Docs)",
      "url": "https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/",
      "kind": "docs",
      "source": "docs.oracle.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "The MySQL Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/mysql-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MySQL Workbench Reference Manual (official PDF)",
      "url": "https://docs.oracle.com/cd/E17952_01/workbench-en/workbench-en.pdf",
      "kind": "pdf",
      "source": "Oracle (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MySQL Crash Course — Sample Chapter 5",
      "url": "https://nostarch.com/download/MySQLCrashCourse_SampleChapter.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MySQL Shell User Guide (official PDF)",
      "url": "https://docs.oracle.com/cd/E17952_01/mysql-shell-26.10-en/mysql-shell-26.10-en.pdf",
      "kind": "pdf",
      "source": "Oracle (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "MySQL Connector/Python Developer Guide (official PDF)",
      "url": "https://docs.oracle.com/cd/E17952_01/connector-python-en/connector-python-en.pdf",
      "kind": "pdf",
      "source": "Oracle (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "MySQL Router Guide (official PDF)",
      "url": "https://docs.oracle.com/cd/E17952_01/mysql-router-26.10-en/mysql-router-26.10-en.pdf",
      "kind": "pdf",
      "source": "Oracle (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "PostgreSQL": [
    {
      "title": "PostgreSQL Documentation (current)",
      "url": "https://www.postgresql.org/docs/current/",
      "kind": "docs",
      "source": "postgresql.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "PostgreSQL 17 Documentation (PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/17/postgresql-17-A4.pdf",
      "kind": "pdf",
      "source": "postgresql.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PostgreSQL 16 Documentation A4 (official PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/16/postgresql-16-A4.pdf",
      "kind": "pdf",
      "source": "PostgreSQL Global Development Group (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "PostGIS in Action — Sample Chapter 1",
      "url": "https://manning-content.s3.amazonaws.com/download/e/4c59388-a645-4a0e-8f47-8771390b03b7/PostGISiA_sampleCh01.pdf",
      "kind": "pdf",
      "source": "Manning (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "PostgreSQL System Administration (free PDF)",
      "url": "https://wiki.postgresql.org/images/6/60/Pgsysadmin.pdf",
      "kind": "pdf",
      "source": "PostgreSQL Wiki / Crunchy Data",
      "language": "English",
      "level": "advanced"
    }
  ],
  "MongoDB": [
    {
      "title": "MongoDB Documentation",
      "url": "https://www.mongodb.com/docs/",
      "kind": "docs",
      "source": "mongodb.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "MongoDB University",
      "url": "https://learn.mongodb.com/",
      "kind": "docs",
      "source": "learn.mongodb.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MongoDB Document Schema Design Cheat Sheet (PDF)",
      "url": "https://webassets.mongodb.com/mongodb_document_schema.pdf",
      "kind": "pdf",
      "source": "webassets.mongodb.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The MongoDB Handbook (free PDF)",
      "url": "https://downloads.flaviocopes.com/books/mongodb-handbook.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Redis": [
    {
      "title": "Redis Documentation",
      "url": "https://redis.io/docs/latest/",
      "kind": "docs",
      "source": "redis.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Redis Developer Hub",
      "url": "https://redis.io/learn/",
      "kind": "docs",
      "source": "redis.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Transforming Traditional Caching for Real-Time Apps (PDF)",
      "url": "https://redis.io/resources/Redis_ePub_Guide_CacheModernization_260226.pdf",
      "kind": "pdf",
      "source": "redis.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "5 Things You Don't Know About Redis (official ebook PDF)",
      "url": "https://redis.io/resources/5-things-you-dont-know-about-redis-e-book.pdf",
      "kind": "pdf",
      "source": "Redis (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Understanding Streams in Redis and Kafka: A Visual Guide (official ebook PDF)",
      "url": "https://redis.io/resources/understanding-streams-in-redis-and-kafka-ebook.pdf",
      "kind": "pdf",
      "source": "Redis (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Building for Real-Time (official ebook PDF)",
      "url": "https://redis.io/resources/redis-building-for-real-time-ebook-update.pdf",
      "kind": "pdf",
      "source": "Redis (official)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "SQLite": [
    {
      "title": "SQLite Documentation",
      "url": "https://www.sqlite.org/docs.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "SQL As Understood By SQLite",
      "url": "https://www.sqlite.org/lang.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "SQLite Command Line Shell",
      "url": "https://www.sqlite.org/cli.html",
      "kind": "docs",
      "source": "sqlite.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "SQLite Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/course-downloads/sqlite.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Oracle Database": [
    {
      "title": "Oracle Database Documentation",
      "url": "https://docs.oracle.com/en/database/oracle/oracle-database/",
      "kind": "docs",
      "source": "docs.oracle.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Oracle Database Concepts (PDF)",
      "url": "https://docs.oracle.com/cd/F32587_01/cncpt/database-concepts.pdf",
      "kind": "pdf",
      "source": "docs.oracle.com",
      "language": "English",
      "level": "advanced"
    }
  ],
  "SQL Server": [
    {
      "title": "SQL Server Documentation",
      "url": "https://learn.microsoft.com/en-us/sql/sql-server/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "SQL Documentation (Microsoft Learn)",
      "url": "https://learn.microsoft.com/en-us/sql/",
      "kind": "docs",
      "source": "learn.microsoft.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Drive Business Continuity with SQL Server (PDF)",
      "url": "https://info.microsoft.com/rs/157-GQE-382/images/EN-CNTNT-eBook-drive-business-continuity-with-SQL-Server.pdf",
      "kind": "pdf",
      "source": "info.microsoft.com",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "MariaDB": [
    {
      "title": "MariaDB Documentation",
      "url": "https://mariadb.com/docs/",
      "kind": "docs",
      "source": "mariadb.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MariaDB Knowledge Base",
      "url": "https://mariadb.com/kb/en/",
      "kind": "docs",
      "source": "mariadb.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "MariaDB.org Documentation",
      "url": "https://mariadb.org/documentation/",
      "kind": "docs",
      "source": "mariadb.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Bridging the Gap: MySQL to MariaDB Migration Guide (official PDF)",
      "url": "https://mariadb.com/wp-content/uploads/2026/02/mysql-to-mariadb-migration-guide_guide_1211.pdf",
      "kind": "pdf",
      "source": "MariaDB (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "MariaDB Enterprise: Security Overview (official whitepaper PDF)",
      "url": "https://mariadb.com/wp-content/uploads/2019/04/mariadb-platform-security-overview_whitepaper_1025.pdf",
      "kind": "pdf",
      "source": "MariaDB (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Supabase": [
    {
      "title": "Supabase Documentation",
      "url": "https://supabase.com/docs",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Supabase Getting Started",
      "url": "https://supabase.com/docs/guides/getting-started",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Supabase Database Overview",
      "url": "https://supabase.com/docs/guides/database/overview",
      "kind": "docs",
      "source": "supabase.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Supabase Handbook (free PDF, author)",
      "url": "https://downloads.flaviocopes.com/course-downloads/supabase.pdf",
      "kind": "pdf",
      "source": "Flavio Copes (author)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Vercel": [
    {
      "title": "Vercel Documentation",
      "url": "https://vercel.com/docs",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Getting Started with Vercel",
      "url": "https://vercel.com/docs/getting-started-with-vercel",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Vercel Frameworks Documentation",
      "url": "https://vercel.com/docs/frameworks",
      "kind": "docs",
      "source": "vercel.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Building, Deploying, and Operating Secure Applications on Vercel (official PDF)",
      "url": "https://assets.vercel.com/image/upload/v1745532177/front/security/Secured_modern_SDLC.pdf",
      "kind": "pdf",
      "source": "Vercel",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Netlify": [
    {
      "title": "Netlify Documentation",
      "url": "https://docs.netlify.com/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Netlify Get Started",
      "url": "https://docs.netlify.com/get-started/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Netlify Frameworks Documentation",
      "url": "https://docs.netlify.com/frameworks/",
      "kind": "docs",
      "source": "docs.netlify.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Modern Web Development on the Jamstack (free O'Reilly report PDF)",
      "url": "https://www.netlify.com/pdf/oreilly-modern-web-development-on-the-jamstack.pdf",
      "kind": "pdf",
      "source": "Netlify / O'Reilly",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Jenkins": [
    {
      "title": "Jenkins Documentation",
      "url": "https://www.jenkins.io/doc/",
      "kind": "docs",
      "source": "jenkins.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Jenkins User Handbook",
      "url": "https://www.jenkins.io/doc/book/",
      "kind": "book",
      "source": "jenkins.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Jenkins Tutorials",
      "url": "https://www.jenkins.io/doc/tutorials/",
      "kind": "docs",
      "source": "jenkins.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Guide to Advanced Jenkins (free PDF)",
      "url": "https://assets.ctfassets.net/vtn4rfaw6n2j/5iDDHm2UcAUCjJQPvyAkZP/b30aeb7f5352ac660ffde4f8c811af8e/Resource_-_The_Guide_to_Advanced_Jenkins.pdf",
      "kind": "pdf",
      "source": "CloudBees",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Terraform": [
    {
      "title": "Terraform Documentation",
      "url": "https://developer.hashicorp.com/terraform/docs",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Terraform Tutorials",
      "url": "https://developer.hashicorp.com/terraform/tutorials",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Terraform CLI Documentation",
      "url": "https://developer.hashicorp.com/terraform/cli",
      "kind": "docs",
      "source": "developer.hashicorp.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Terraform Cloud Security & Compliance Whitepaper (PDF)",
      "url": "https://www.datocms-assets.com/2885/1597192271-tfc4bsecuritybriefv2.pdf",
      "kind": "pdf",
      "source": "HashiCorp",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Postman": [
    {
      "title": "Postman Learning Center",
      "url": "https://learning.postman.com/docs/introduction/overview/",
      "kind": "docs",
      "source": "learning.postman.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Postman Quick Start",
      "url": "https://learning.postman.com/docs/getting-started/first-steps/sending-the-first-request/",
      "kind": "docs",
      "source": "learning.postman.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Postman API Testing",
      "url": "https://www.postman.com/api-platform/api-testing/",
      "kind": "docs",
      "source": "postman.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "2025 State of the API Report (Postman official PDF)",
      "url": "https://voyager.postman.com/doc/postman-state-of-the-api-report-2025.pdf",
      "kind": "pdf",
      "source": "Postman (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The API-First Enterprise (Postman official PDF)",
      "url": "https://voyager.postman.com/book/the-api-first-enterprise-postman.pdf",
      "kind": "pdf",
      "source": "Postman (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "UI/UX Design": [
    {
      "title": "Nielsen Norman Group Articles",
      "url": "https://www.nngroup.com/articles/",
      "kind": "docs",
      "source": "nngroup.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Apple Human Interface Guidelines",
      "url": "https://developer.apple.com/design/human-interface-guidelines",
      "kind": "docs",
      "source": "developer.apple.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Interaction Design Foundation Literature",
      "url": "https://www.interaction-design.org/literature",
      "kind": "docs",
      "source": "interaction-design.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Strategic Design for FAQs: Usability Guidelines (free report PDF)",
      "url": "https://media.nngroup.com/media/reports/free/Strategic_Design_for_Frequently_Asked_Questions.pdf",
      "kind": "pdf",
      "source": "Nielsen Norman Group (official free report)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "UX Deliverables Glossary (NN/g PDF)",
      "url": "https://media.nngroup.com/media/articles/attachments/UX-Deliverables-Glossary-PDF-2.pdf",
      "kind": "pdf",
      "source": "Nielsen Norman Group (official)",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Figma": [
    {
      "title": "Figma Help Center",
      "url": "https://help.figma.com/hc/en-us",
      "kind": "docs",
      "source": "help.figma.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Figma Resource Library",
      "url": "https://www.figma.com/resource-library/",
      "kind": "docs",
      "source": "figma.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Figma Design Basics",
      "url": "https://www.figma.com/resource-library/design-basics/",
      "kind": "docs",
      "source": "figma.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Design Systems 101: What Is a Design System? (official PDF)",
      "url": "https://static.figma.com/uploads/9782ac1c06a443b6e2934ca30888e7f45e89fa49",
      "kind": "pdf",
      "source": "Figma",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Design Systems 102: How to Build Your Design System (official PDF)",
      "url": "https://static.figma.com/uploads/b45ca996363483a82c3ab9ef6e3bcf072ade549c",
      "kind": "pdf",
      "source": "Figma",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Adobe Photoshop": [
    {
      "title": "Photoshop User Guide",
      "url": "https://helpx.adobe.com/photoshop/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Photoshop (Adobe)",
      "url": "https://www.adobe.com/learn/photoshop",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "How to Use Photoshop for Beginners (Adobe)",
      "url": "https://www.adobe.com/products/photoshop/how-to-use.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Photoshop Keyboard Shortcuts (official PDF)",
      "url": "https://helpx.adobe.com/content/dam/help/en/photoshop/using/default-keyboard-shortcuts/photoshop-keyboard-shortcuts.pdf",
      "kind": "pdf",
      "source": "Adobe Help",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Adobe Illustrator": [
    {
      "title": "Illustrator User Guide",
      "url": "https://helpx.adobe.com/illustrator/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Illustrator (Adobe)",
      "url": "https://www.adobe.com/learn/illustrator",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Adobe Illustrator Product Page",
      "url": "https://www.adobe.com/products/illustrator.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Adobe Illustrator CC Guide (official PDF)",
      "url": "https://cdn.edex.adobe.com/v3/uploads/resourceFile/2018/82303c61-6102-11e2-9a53-12313b016471.4a207ef6-2469-4473-9cf4-7f94eb7439f2.pdf",
      "kind": "pdf",
      "source": "Adobe Education Exchange",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Graphic Design": [
    {
      "title": "Adobe Design Discover",
      "url": "https://www.adobe.com/creativecloud/design/discover.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Adobe Creative Cloud Design",
      "url": "https://www.adobe.com/creativecloud/design.html",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Interaction Design Foundation Courses",
      "url": "https://www.interaction-design.org/courses",
      "kind": "docs",
      "source": "interaction-design.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Graphic Design and Print Production Fundamentals (open textbook PDF, CC BY)",
      "url": "https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/252/1/Graphic-Design-and-Print-Production-Fundamentals-1447356112.pdf",
      "kind": "pdf",
      "source": "BCcampus / eCampusOntario",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Software Engineering": [
    {
      "title": "Software Engineering at Google (free online book)",
      "url": "https://abseil.io/resources/swe-book",
      "kind": "book",
      "source": "abseil.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Software Engineering at Google — Table of Contents",
      "url": "https://abseil.io/resources/swe-book/html/toc.html",
      "kind": "book",
      "source": "abseil.io",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Google Engineering Practices Documentation",
      "url": "https://google.github.io/eng-practices/",
      "kind": "docs",
      "source": "google.github.io",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Handbook of Software Engineering Methods, 2nd ed. (open textbook PDF, CC BY-NC)",
      "url": "https://open.oregonstate.education/setextbook/open/download?type=pdf",
      "kind": "pdf",
      "source": "Oregon State University",
      "language": "English",
      "level": "beginner"
    }
  ],
  "IoT": [
    {
      "title": "Arduino Documentation",
      "url": "https://docs.arduino.cc/",
      "kind": "docs",
      "source": "docs.arduino.cc",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "ESP-IDF Programming Guide (Espressif)",
      "url": "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/",
      "kind": "docs",
      "source": "docs.espressif.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Raspberry Pi Pico Datasheet (PDF)",
      "url": "https://datasheets.raspberrypi.com/pico/pico-datasheet.pdf",
      "kind": "pdf",
      "source": "datasheets.raspberrypi.com",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Cyber Security": [
    {
      "title": "OWASP Application Security Verification Standard 4.0.3 (PDF)",
      "url": "https://github.com/OWASP/ASVS/raw/master/4.0/OWASP%20Application%20Security%20Verification%20Standard%204.0.3-en.pdf",
      "kind": "pdf",
      "source": "github.com/OWASP",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "NIST Cybersecurity Framework",
      "url": "https://www.nist.gov/cyberframework",
      "kind": "docs",
      "source": "nist.gov",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "OWASP Top 10",
      "url": "https://owasp.org/www-project-top-ten/",
      "kind": "docs",
      "source": "owasp.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "CISA Cybersecurity Best Practices",
      "url": "https://www.cisa.gov/cybersecurity",
      "kind": "docs",
      "source": "cisa.gov",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "NIST Cybersecurity Framework 2.0 (CSWP 29, official PDF)",
      "url": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
      "kind": "pdf",
      "source": "NIST (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "NIST SP 800-218: Secure Software Development Framework (official PDF)",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf",
      "kind": "pdf",
      "source": "NIST (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "CISA Zero Trust Maturity Model, Version 2 (official PDF)",
      "url": "https://www.cisa.gov/sites/default/files/2023-04/zero_trust_maturity_model_v2_508.pdf",
      "kind": "pdf",
      "source": "CISA (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "NIST SP 800-207: Zero Trust Architecture (official PDF)",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
      "kind": "pdf",
      "source": "NIST (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "OWASP Mobile Application Security Verification Standard (MASVS, PDF)",
      "url": "https://github.com/OWASP/owasp-masvs/releases/latest/download/OWASP_MASVS.pdf",
      "kind": "pdf",
      "source": "OWASP (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Ethical Hacking": [
    {
      "title": "OWASP Web Security Testing Guide v4.2 (PDF)",
      "url": "https://github.com/OWASP/wstg/releases/download/v4.2/wstg-v4.2.pdf",
      "kind": "pdf",
      "source": "github.com/OWASP",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Kali Linux Documentation",
      "url": "https://www.kali.org/docs/",
      "kind": "docs",
      "source": "kali.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "OWASP Web Security Testing Guide (project)",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "docs",
      "source": "owasp.org",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Ethical Hacking — Sample Chapter 2",
      "url": "https://nostarch.com/download/samples/EthicalHacking_Ch2_07162021.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Linux Basics for Hackers, 2nd Edition — Sample Chapter 8",
      "url": "https://nostarch.com/download/LinuxBasicsforHackers2e_chapter8.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "MITRE ATT&CK: Design and Philosophy (official PDF)",
      "url": "https://attack.mitre.org/docs/ATTACK_Design_and_Philosophy_March_2020.pdf",
      "kind": "pdf",
      "source": "MITRE (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Red Team Engineering — Sample Chapter 2",
      "url": "https://nostarch.com/download/samples/RedTeamEngineering_Chapter2.pdf",
      "kind": "pdf",
      "source": "No Starch Press (publisher sample chapter)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Blockchain": [
    {
      "title": "Bitcoin: A Peer-to-Peer Electronic Cash System (PDF)",
      "url": "https://bitcoin.org/bitcoin.pdf",
      "kind": "pdf",
      "source": "bitcoin.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Ethereum Developer Documentation",
      "url": "https://ethereum.org/en/developers/docs/",
      "kind": "docs",
      "source": "ethereum.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Learn Ethereum",
      "url": "https://ethereum.org/en/learn/",
      "kind": "docs",
      "source": "ethereum.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Ethereum Whitepaper (official PDF)",
      "url": "https://ethereum.org/content/whitepaper/whitepaper-pdf/Ethereum_Whitepaper_-_Buterin_2014.pdf",
      "kind": "pdf",
      "source": "Ethereum.org (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "DevOps": [
    {
      "title": "Site Reliability Engineering (free online book)",
      "url": "https://sre.google/sre-book/table-of-contents/",
      "kind": "book",
      "source": "sre.google",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "DORA Research",
      "url": "https://dora.dev/",
      "kind": "docs",
      "source": "dora.dev",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Google Cloud DevOps Architecture",
      "url": "https://cloud.google.com/architecture/devops",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "2024 Accelerate State of DevOps Report (official PDF)",
      "url": "https://services.google.com/fh/files/misc/2024_final_dora_report.pdf",
      "kind": "pdf",
      "source": "Google DORA",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Enterprise Roadmap to SRE (free PDF)",
      "url": "https://sre.google/static/pdf/enterprise-roadmap-to-sre.pdf",
      "kind": "pdf",
      "source": "Google SRE / O'Reilly",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Software Testing & QA": [
    {
      "title": "ISTQB Certified Tester Foundation Level (CTFL)",
      "url": "https://www.istqb.org/certifications/certified-tester-foundation-level",
      "kind": "docs",
      "source": "istqb.org",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "ISTQB CTFL Sample Exam — Answers (PDF)",
      "url": "https://istqb.org/?sdm_process_download=1&download_id=3357",
      "kind": "pdf",
      "source": "istqb.org",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Selenium Documentation",
      "url": "https://www.selenium.dev/documentation/",
      "kind": "docs",
      "source": "selenium.dev",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Playwright Documentation",
      "url": "https://playwright.dev/docs/intro",
      "kind": "docs",
      "source": "playwright.dev",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "System Design": [
    {
      "title": "The System Design Primer",
      "url": "https://github.com/donnemartin/system-design-primer",
      "kind": "book",
      "source": "github.com/donnemartin",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "AWS Architecture Center",
      "url": "https://aws.amazon.com/architecture/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "AWS Well-Architected Framework (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/framework/wellarchitected-framework.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Martin Fowler — Software Architecture Guide",
      "url": "https://martinfowler.com/architecture/",
      "kind": "docs",
      "source": "martinfowler.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "AWS Well-Architected Framework: Performance Efficiency Pillar (official PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/performance-efficiency-pillar/wellarchitected-performance-efficiency-pillar.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "AWS Well-Architected Framework: Operational Excellence Pillar (official PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/operational-excellence-pillar/wellarchitected-operational-excellence-pillar.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "Microservices on AWS (official whitepaper PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/microservices-on-aws/microservices-on-aws.pdf",
      "kind": "pdf",
      "source": "Amazon Web Services (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Cloud Computing": [
    {
      "title": "What Is Cloud Computing? (AWS)",
      "url": "https://aws.amazon.com/what-is-cloud-computing/",
      "kind": "docs",
      "source": "aws.amazon.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "What Is Cloud Computing? (Google Cloud)",
      "url": "https://cloud.google.com/learn/what-is-cloud-computing",
      "kind": "docs",
      "source": "cloud.google.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "What Is Cloud Computing? (Microsoft Azure)",
      "url": "https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing",
      "kind": "docs",
      "source": "azure.microsoft.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Overview of Amazon Web Services (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-overview/aws-overview.pdf",
      "kind": "pdf",
      "source": "docs.aws.amazon.com",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Digital Marketing": [
    {
      "title": "Grow with Google — Digital Skills",
      "url": "https://learndigital.withgoogle.com/digitalgarage",
      "kind": "docs",
      "source": "learndigital.withgoogle.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "HubSpot Academy",
      "url": "https://academy.hubspot.com/",
      "kind": "docs",
      "source": "academy.hubspot.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Meta for Business — Learn",
      "url": "https://www.facebook.com/business/learn",
      "kind": "docs",
      "source": "facebook.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Digital Marketing for Beginners: Guide for Small Businesses (free PDF)",
      "url": "https://cdn2.hubspot.net/hubfs/53/Digital%20Marketing%20Guide%20to%20Small%20Businesses-3.pdf",
      "kind": "pdf",
      "source": "HubSpot",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "The Essential Guide to Writing and Launching eBooks That Generate Leads (HubSpot ebook PDF)",
      "url": "https://www.hubspot.com/hubfs/docs/the-essential-guide-to-writing-and-launching-ebooks-that-generate-leads.pdf",
      "kind": "pdf",
      "source": "HubSpot (publisher)",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Video Editing": [
    {
      "title": "Premiere Pro User Guide",
      "url": "https://helpx.adobe.com/premiere-pro/user-guide.html",
      "kind": "docs",
      "source": "helpx.adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Learn Premiere Pro (Adobe)",
      "url": "https://www.adobe.com/learn/premiere-pro",
      "kind": "docs",
      "source": "adobe.com",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "DaVinci Resolve 19 Reference Manual (PDF)",
      "url": "https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_19_Reference_Manual.pdf",
      "kind": "pdf",
      "source": "documents.blackmagicdesign.com",
      "language": "English",
      "level": "advanced"
    },
    {
      "title": "DaVinci Resolve Training",
      "url": "https://www.blackmagicdesign.com/products/davinciresolve/training",
      "kind": "docs",
      "source": "blackmagicdesign.com",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Network Security": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "CISA",
      "title": "Best Practices to Protect You, Your Network, and Your Information",
      "url": "https://www.cisa.gov/news-events/alerts/2015/07/31/best-practices-protect-you-your-network-and-your-information"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy",
      "url": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "NIST",
      "title": "NIST SP 800-94: Guide to Intrusion Detection and Prevention Systems (IDPS)",
      "url": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-94.pdf"
    }
  ],
  "Penetration Testing": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Kali Linux (OffSec)",
      "title": "Kali Linux Documentation",
      "url": "https://www.kali.org/docs/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-115: Technical Guide to Information Security Testing and Assessment",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "advanced",
      "source": "OWASP",
      "title": "OWASP Web Security Testing Guide",
      "url": "https://wstg.owasp.org/"
    }
  ],
  "Digital Forensics": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "The Sleuth Kit / Autopsy Project",
      "title": "Autopsy Digital Forensics Platform Documentation",
      "url": "https://www.sleuthkit.org/autopsy/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "NIST",
      "title": "NIST SP 800-101 Rev. 1: Guidelines on Mobile Device Forensics",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-101r1.pdf"
    }
  ],
  "Cryptography": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "NIST CSRC",
      "title": "Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management — Part 1: General",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57Pt1r5.pdf"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "Dan Boneh & Victor Shoup (authors, free draft)",
      "title": "A Graduate Course in Applied Cryptography (Boneh & Shoup)",
      "url": "https://toc.cryptobook.us/book.pdf"
    },
    {
      "title": "Handbook of Applied Cryptography — Sample Chapter 1",
      "url": "https://cacr.uwaterloo.ca/hac/about/chap1.pdf",
      "kind": "pdf",
      "source": "Menezes, van Oorschot & Vanstone / University of Waterloo",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Handbook of Applied Cryptography — Sample Chapter 2",
      "url": "https://cacr.uwaterloo.ca/hac/about/chap2.pdf",
      "kind": "pdf",
      "source": "Menezes, van Oorschot & Vanstone / University of Waterloo",
      "language": "English",
      "level": "intermediate"
    }
  ],
  "Security Operations (SOC)": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Microsoft Learn",
      "title": "Microsoft Sentinel Overview",
      "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "MITRE",
      "title": "MITRE ATT&CK Knowledge Base",
      "url": "https://attack.mitre.org/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf"
    }
  ],
  "Web Application Security": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "OWASP",
      "title": "OWASP Top 10:2021",
      "url": "https://top10.owasp.org/2021/"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "OWASP",
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "OWASP (official GitHub release)",
      "title": "OWASP Web Security Testing Guide v4.2 (PDF)",
      "url": "https://github.com/OWASP/wstg/releases/download/v4.2/wstg-v4.2.pdf"
    }
  ],
  "Malware Analysis": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "CISA",
      "title": "StopRansomware Guide",
      "url": "https://www.cisa.gov/stopransomware/ransomware-guide"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling for Desktops and Laptops",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "advanced",
      "source": "REMnux Project",
      "title": "REMnux Documentation",
      "url": "https://docs.remnux.org/"
    }
  ],
  "Cloud Security": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Amazon Web Services",
      "title": "AWS Well-Architected Framework — Security Pillar",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Cloud Security Alliance",
      "title": "Security Guidance for Cloud Computing v5",
      "url": "https://cloudsecurityalliance.org/artifacts/security-guidance-v5"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "NIST",
      "title": "NIST SP 800-210: General Access Control Guidance for Cloud Systems",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-210.pdf"
    }
  ],
  "CompTIA Security+": [
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "CompTIA (official)",
      "title": "CompTIA Security+ SY0-701 Exam Objectives",
      "url": "https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-security-sy0-701-exam-objectives-(6-0).pdf"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "NIST",
      "title": "NIST Cybersecurity Framework",
      "url": "https://www.nist.gov/cyberframework"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "NIST",
      "title": "NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations",
      "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf"
    }
  ],
  "Data Analyst": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Microsoft Learn",
      "title": "Get started with Microsoft data analytics",
      "url": "https://learn.microsoft.com/en-us/training/paths/data-analytics-microsoft/"
    },
    {
      "kind": "book",
      "language": "English",
      "level": "intermediate",
      "source": "Wes McKinney (author)",
      "title": "Python for Data Analysis (3rd Edition, online book)",
      "url": "https://wesmckinney.com/book/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Microsoft",
      "title": "Study guide for Exam PL-300: Microsoft Power BI Data Analyst",
      "url": "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/RWREll.pdf"
    }
  ],
  "Statistics": [
    {
      "kind": "book",
      "language": "English",
      "level": "beginner",
      "source": "OpenIntro",
      "title": "OpenIntro Statistics (4th Edition)",
      "url": "https://www.openintro.org/book/os/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "Allen B. Downey / Green Tea Press",
      "title": "Think Stats: Probability and Statistics for Programmers (2nd Edition)",
      "url": "https://greenteapress.com/thinkstats2/thinkstats2.pdf"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "NIST",
      "title": "NIST/SEMATECH e-Handbook of Statistical Methods",
      "url": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "title": "OpenIntro Statistics, 4th Edition (free PDF, CC BY-SA)",
      "url": "https://pages.ischool.utexas.edu/i306StatisticsForInformatics/os.pdf",
      "kind": "pdf",
      "source": "OpenIntro / University of Texas at Austin",
      "language": "English",
      "level": "beginner"
    }
  ],
  "Data Visualization": [
    {
      "kind": "book",
      "language": "English",
      "level": "beginner",
      "source": "Claus O. Wilke (author)",
      "title": "Fundamentals of Data Visualization",
      "url": "https://clauswilke.com/dataviz/"
    },
    {
      "kind": "book",
      "language": "English",
      "level": "intermediate",
      "source": "Kieran Healy (author)",
      "title": "Data Visualization: A Practical Introduction",
      "url": "https://socviz.co/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "Posit (RStudio)",
      "title": "Data Visualization with ggplot2 Cheat Sheet",
      "url": "https://rstudio.github.io/cheatsheets/data-visualization.pdf"
    }
  ],
  "Apache Spark": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Apache Software Foundation",
      "title": "Apache Spark Quick Start",
      "url": "https://spark.apache.org/docs/latest/quick-start.html"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Apache Software Foundation",
      "title": "Apache Spark Documentation",
      "url": "https://spark.apache.org/docs/latest/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "Databricks",
      "title": "8 Steps for a Developer to Learn Apache Spark with Delta Lake",
      "url": "https://www.databricks.com/wp-content/uploads/2021/06/Ebook_8-Steps-V2.pdf"
    }
  ],
  "Apache Kafka": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Apache Software Foundation",
      "title": "Apache Kafka Quickstart",
      "url": "https://kafka.apache.org/quickstart"
    },
    {
      "kind": "book",
      "language": "English",
      "level": "intermediate",
      "source": "Confluent / O'Reilly",
      "title": "Kafka: The Definitive Guide (free eBook)",
      "url": "https://www.confluent.io/resources/ebook/kafka-the-definitive-guide/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Confluent",
      "title": "Kafka in the Cloud: Why It's 10x Better With Confluent",
      "url": "https://assets.confluent.io/m/3ecd5dbe84f2a1a8/original/20221028-EB-Kafka_in_the_Cloud_10x.pdf?session_ref=direct"
    }
  ],
  "Hadoop": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Apache Software Foundation",
      "title": "Setting up a Single Node Cluster (Apache Hadoop)",
      "url": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/SingleCluster.html"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Apache Software Foundation",
      "title": "MapReduce Tutorial",
      "url": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "Cloudera",
      "title": "Cloudera QuickStart Guide (CDH 5)",
      "url": "https://docs.cloudera.com/documentation/enterprise/5-11-x/PDF/cloudera-quickstart.pdf"
    }
  ],
  "Data Engineering": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "DataTalks.Club",
      "title": "Data Engineering Zoomcamp",
      "url": "https://github.com/DataTalksClub/data-engineering-zoomcamp"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Google Cloud",
      "title": "Professional Data Engineer Certification (learning path)",
      "url": "https://cloud.google.com/learn/certification/data-engineer"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Databricks",
      "title": "The Big Book of Data Engineering",
      "url": "https://www.databricks.com/sites/default/files/2026-09/big-book-data-engineering.pdf"
    }
  ],
  "Apache Airflow": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Apache Software Foundation",
      "title": "Apache Airflow Tutorial",
      "url": "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Astronomer",
      "title": "Learn Apache Airflow (Astronomer Docs)",
      "url": "https://www.astronomer.io/docs/learn/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "Astronomer / Manning",
      "title": "Data Pipelines with Apache Airflow, Second Edition (MEAP, sponsored by Astronomer)",
      "url": "https://www.astronomer.io/uploads/deruiter_MEAP_v18_Astronomer.pdf"
    }
  ],
  "dbt": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "dbt Labs",
      "title": "What is dbt? (dbt Developer Hub)",
      "url": "https://docs.getdbt.com/docs/introduction"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "dbt Labs",
      "title": "dbt Best Practice Guides",
      "url": "https://docs.getdbt.com/best-practices"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "dbt Labs",
      "title": "Accelerators for Cloud Data Platform Transitions",
      "url": "https://www.getdbt.com/dbt-assets/dbt-cdwguide-final"
    }
  ],
  "Looker Studio": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Google Cloud Documentation",
      "title": "Welcome to Data Studio (formerly Looker Studio)",
      "url": "https://docs.cloud.google.com/data-studio/welcome"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Google Cloud Documentation",
      "title": "Tutorial: Create a new report",
      "url": "https://docs.cloud.google.com/data-studio/tutorial-create-a-new-report"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Google Cloud Documentation",
      "title": "Add data to a report",
      "url": "https://docs.cloud.google.com/data-studio/add-data-to-a-report"
    }
  ],
  "Apache Cassandra": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Apache Software Foundation",
      "title": "Getting Started with Apache Cassandra",
      "url": "https://cassandra.apache.org/doc/latest/cassandra/getting-started/index.html"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Apache Software Foundation",
      "title": "Apache Cassandra Documentation",
      "url": "https://cassandra.apache.org/doc/latest/"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "DataStax",
      "title": "Data Modeling Concepts (CQL)",
      "url": "https://docs.datastax.com/en/cql-oss/3.3/cql/ddl/dataModelingApproach.html"
    }
  ],
  "Amazon DynamoDB": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Amazon Web Services",
      "title": "What is Amazon DynamoDB? (Developer Guide)",
      "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Amazon Web Services",
      "title": "Amazon DynamoDB Developer Guide (PDF)",
      "url": "https://docs.aws.amazon.com/pdfs/amazondynamodb/latest/developerguide/dynamodb-dg.pdf"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "advanced",
      "source": "Amazon Web Services",
      "title": "Best Practices for Designing and Using Partition Keys Effectively",
      "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html"
    }
  ],
  "Elasticsearch": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Elastic",
      "title": "Elasticsearch Documentation Hub",
      "url": "https://www.elastic.co/docs/products/elasticsearch"
    },
    {
      "kind": "book",
      "language": "English",
      "level": "intermediate",
      "source": "Elastic / O'Reilly",
      "title": "Elasticsearch: The Definitive Guide",
      "url": "https://www.elastic.co/guide/en/elasticsearch/guide/current/index.html"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Elastic",
      "title": "Implementing Search for Your Knowledge Base (eBook)",
      "url": "https://www.elastic.co/pdf/elastic-implementing-search-for-your-knowledge-base-public-sector-version.pdf"
    }
  ],
  "Neo4j": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Neo4j",
      "title": "Neo4j Getting Started",
      "url": "https://neo4j.com/docs/getting-started/"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Neo4j",
      "title": "Neo4j Cypher Manual",
      "url": "https://neo4j.com/docs/cypher-manual/current/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "beginner",
      "source": "Neo4j / Packt",
      "title": "Learning Neo4j (free eBook)",
      "url": "https://go.neo4j.com/rs/710-RRC-335/images/LearningNeo4j_eBook.pdf"
    }
  ],
  "ClickHouse": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "ClickHouse",
      "title": "Introduction to ClickHouse",
      "url": "https://clickhouse.com/docs/en/intro"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "ClickHouse",
      "title": "ClickHouse Guides",
      "url": "https://clickhouse.com/docs/guides/clickhouse"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "Altinity",
      "title": "So That's Why It's So Fast! An Introduction to ClickHouse Internals",
      "url": "https://altinity.com/wp-content/uploads/2022/05/So-Thats-Why-Its-So-Fast-An-Introduction-to-ClickHouse-Internals-2022-05-16.pdf"
    }
  ],
  "Snowflake": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Snowflake",
      "title": "Getting Started with Snowflake",
      "url": "https://docs.snowflake.com/en/user-guide-getting-started"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Snowflake",
      "title": "Snowflake Documentation",
      "url": "https://docs.snowflake.com/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "intermediate",
      "source": "Snowflake",
      "title": "5 Best Practices for Data Warehouse Development (eBook)",
      "url": "https://www.snowflake.com/wp-content/uploads/2019/07/5-best-practices-for-data-warehouse-development-1.pdf"
    }
  ],
  "Google BigQuery": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Google Cloud Documentation",
      "title": "Introduction to BigQuery",
      "url": "https://cloud.google.com/bigquery/docs/introduction"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Google Cloud Documentation",
      "title": "BigQuery Documentation",
      "url": "https://cloud.google.com/bigquery/docs"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Google Cloud Documentation",
      "title": "GoogleSQL Query Syntax",
      "url": "https://cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax"
    }
  ],
  "Database Design": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "PostgreSQL Global Development Group",
      "title": "PostgreSQL Tutorial",
      "url": "https://www.postgresql.org/docs/current/tutorial.html"
    },
    {
      "kind": "book",
      "language": "English",
      "level": "intermediate",
      "source": "Silberschatz, Korth & Sudarshan (authors)",
      "title": "Database System Concepts (author site)",
      "url": "https://www.db-book.com/"
    },
    {
      "kind": "pdf",
      "language": "English",
      "level": "advanced",
      "source": "PostgreSQL Global Development Group",
      "title": "PostgreSQL 17 Documentation (PDF)",
      "url": "https://www.postgresql.org/files/documentation/pdf/17/postgresql-17-A4.pdf"
    }
  ],
  "Firestore": [
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Google Firebase",
      "title": "Cloud Firestore Quickstart",
      "url": "https://firebase.google.com/docs/firestore/quickstart"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "beginner",
      "source": "Google Firebase",
      "title": "Cloud Firestore Documentation",
      "url": "https://firebase.google.com/docs/firestore"
    },
    {
      "kind": "docs",
      "language": "English",
      "level": "intermediate",
      "source": "Google Firebase",
      "title": "Cloud Firestore Data Model",
      "url": "https://firebase.google.com/docs/firestore/data-model"
    }
  ],
  "Visual Studio Code": [
    {
      "title": "Basic Editing in Visual Studio Code",
      "url": "https://code.visualstudio.com/docs/editing/codebasics",
      "kind": "docs",
      "source": "Microsoft (official VS Code docs)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Visual Studio Code Keyboard Shortcuts Reference (Windows)",
      "url": "https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf",
      "kind": "pdf",
      "source": "Microsoft (official VS Code docs)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Visual Studio Code Extension API",
      "url": "https://code.visualstudio.com/api",
      "kind": "docs",
      "source": "Microsoft (official VS Code docs)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Ansible": [
    {
      "title": "Getting Started with Ansible",
      "url": "https://docs.ansible.com/projects/ansible/latest/getting_started/index.html",
      "kind": "docs",
      "source": "Ansible Community Documentation (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Introduction to Playbooks",
      "url": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html",
      "kind": "docs",
      "source": "Ansible Community Documentation (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Protecting Sensitive Data with Ansible Vault",
      "url": "https://docs.ansible.com/projects/ansible/latest/vault_guide/vault.html",
      "kind": "docs",
      "source": "Ansible Community Documentation (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Nginx": [
    {
      "title": "Beginner's Guide to NGINX",
      "url": "https://nginx.org/en/docs/beginners_guide.html",
      "kind": "docs",
      "source": "nginx.org (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "NGINX Admin Guide",
      "url": "https://docs.f5.com/nginx/admin-guide/",
      "kind": "docs",
      "source": "F5 NGINX Documentation (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "HTTP Load Balancing with NGINX",
      "url": "https://docs.f5.com/nginx/admin-guide/load-balancer/http-load-balancer/",
      "kind": "docs",
      "source": "F5 NGINX Documentation (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Prometheus": [
    {
      "title": "Prometheus Overview",
      "url": "https://prometheus.io/docs/introduction/overview/",
      "kind": "docs",
      "source": "Prometheus Project (official, CNCF)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Querying Basics (PromQL)",
      "url": "https://prometheus.io/docs/prometheus/latest/querying/basics/",
      "kind": "docs",
      "source": "Prometheus Project (official, CNCF)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Instrumentation Best Practices",
      "url": "https://prometheus.io/docs/practices/instrumentation/",
      "kind": "docs",
      "source": "Prometheus Project (official, CNCF)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Grafana": [
    {
      "title": "Get Started with Grafana",
      "url": "https://grafana.com/docs/grafana/latest/fundamentals/getting-started/",
      "kind": "docs",
      "source": "Grafana Labs (official docs)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Grafana Dashboards",
      "url": "https://grafana.com/docs/grafana/latest/visualizations/dashboards/",
      "kind": "docs",
      "source": "Grafana Labs (official docs)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Grafana Alerting",
      "url": "https://grafana.com/docs/grafana/latest/alerting/",
      "kind": "docs",
      "source": "Grafana Labs (official docs)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "GitHub Actions": [
    {
      "title": "Quickstart for GitHub Actions",
      "url": "https://docs.github.com/en/actions/get-started/quickstart",
      "kind": "docs",
      "source": "GitHub Docs (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Workflow Syntax for GitHub Actions",
      "url": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
      "kind": "docs",
      "source": "GitHub Docs (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Secure Use Reference for GitHub Actions",
      "url": "https://docs.github.com/en/actions/reference/security/secure-use",
      "kind": "docs",
      "source": "GitHub Docs (official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "CI/CD Pipelines": [
    {
      "title": "Get Started with GitLab CI/CD",
      "url": "https://docs.gitlab.com/ci/",
      "kind": "docs",
      "source": "GitLab Documentation (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "DevOps Capabilities (Continuous Integration & Delivery)",
      "url": "https://docs.cloud.google.com/architecture/devops",
      "kind": "docs",
      "source": "Google Cloud Architecture Center / DORA (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Continuous Delivery Capability Guide",
      "url": "https://dora.dev/capabilities/continuous-delivery/",
      "kind": "docs",
      "source": "DORA (Google, official)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Data Structures & Algorithms": [
    {
      "title": "Open Data Structures (Java Edition)",
      "url": "https://opendatastructures.org/ods-java.pdf",
      "kind": "pdf",
      "source": "Pat Morin / Open Data Structures (author, CC-licensed open textbook)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Algorithms, 4th Edition (online book site)",
      "url": "https://algs4.cs.princeton.edu/home/",
      "kind": "book",
      "source": "Sedgewick & Wayne, Princeton University (authors)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Algorithms",
      "url": "https://jeffe.cs.illinois.edu/teaching/algorithms/book/Algorithms-JeffE.pdf",
      "kind": "pdf",
      "source": "Jeff Erickson, University of Illinois (author, free open textbook)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Computer Networks": [
    {
      "title": "An Introduction to Computer Networks (2nd Edition)",
      "url": "https://intronetworks.cs.luc.edu/current2/ComputerNetworks.pdf",
      "kind": "pdf",
      "source": "Peter L. Dordal, Loyola University Chicago (author, CC-licensed open textbook)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Computer Networks: A Systems Approach (open online edition)",
      "url": "https://book.systemsapproach.org/",
      "kind": "book",
      "source": "Peterson & Davie / Systems Approach project (authors, CC BY 4.0)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "RFC 9293: Transmission Control Protocol (TCP)",
      "url": "https://www.rfc-editor.org/rfc/rfc9293.pdf",
      "kind": "pdf",
      "source": "IETF / RFC Editor (official standard)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Operating Systems": [
    {
      "title": "Operating Systems: Three Easy Pieces — Introduction Chapter",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf",
      "kind": "pdf",
      "source": "Arpaci-Dusseau & Arpaci-Dusseau, University of Wisconsin–Madison (authors, free book)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Operating Systems: Three Easy Pieces (full free book)",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      "kind": "book",
      "source": "Arpaci-Dusseau & Arpaci-Dusseau, University of Wisconsin–Madison (authors, free book)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "xv6: A Simple Unix-like Teaching Operating System (book)",
      "url": "https://pdos.csail.mit.edu/6.828/2023/xv6/book-riscv-rev3.pdf",
      "kind": "pdf",
      "source": "MIT PDOS / CSAIL (official course book)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Object-Oriented Programming": [
    {
      "title": "Object-Oriented Programming Concepts (Java Tutorials)",
      "url": "https://docs.oracle.com/javase/tutorial/java/concepts/",
      "kind": "docs",
      "source": "Oracle (official Java Tutorials)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "Think Java: How to Think Like a Computer Scientist (2nd Edition)",
      "url": "https://greenteapress.com/thinkjava7/thinkjava2.pdf",
      "kind": "pdf",
      "source": "Allen B. Downey / Green Tea Press (author, CC-licensed)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "Blueprints: Creating, Describing, and Implementing Designs for Larger-scale Software Projects",
      "url": "https://open.umn.edu/opentextbooks/textbooks/842",
      "kind": "book",
      "source": "Stephen Davies, University of Mary Washington / Open Textbook Library (open textbook)",
      "language": "English",
      "level": "advanced"
    }
  ],
  "Computer Architecture": [
    {
      "title": "Computation Structures (6.004, Spring 2017)",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
      "kind": "docs",
      "source": "MIT OpenCourseWare (official)",
      "language": "English",
      "level": "beginner"
    },
    {
      "title": "RISC-V Unprivileged ISA Specification (ratified, online)",
      "url": "https://docs.riscv.org/reference/isa/v20260120/unpriv/colophon.html",
      "kind": "docs",
      "source": "RISC-V International (official)",
      "language": "English",
      "level": "intermediate"
    },
    {
      "title": "The RISC-V Instruction Set Manual, Volume I: Unprivileged ISA (20191213)",
      "url": "https://github.com/riscv/riscv-isa-manual/releases/download/Ratified-IMAFDQC/riscv-spec-20191213.pdf",
      "kind": "pdf",
      "source": "RISC-V International (official GitHub release, CC BY 4.0)",
      "language": "English",
      "level": "advanced"
    }
  ]
};

export function resourcesForCourse(name: string): CourseResource[] {
  return courseResources[name] ?? [];
}
