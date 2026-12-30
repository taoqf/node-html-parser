# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [9.1.0](https://github.com/taoqf/node-html-parser/compare/v9.0.25...v9.1.0) (2026-12-30)


### Features

* add nextSibling, previousSibling and their element versions to text and comment nodes ([e026816](https://github.com/taoqf/node-html-parser/commit/e026816648ab22b13916d8f1efcdd57f0a07d461))


### Bug Fixes

* close an open button when another button starts ([6c07d6e](https://github.com/taoqf/node-html-parser/commit/6c07d6e843c5b0ebffe96530279e01a7d3d73af9))
* end an unclosed b with the element it is in ([483fa8d](https://github.com/taoqf/node-html-parser/commit/483fa8d11ee84edeeea53a3b6b27b7436a69254d))
* end an unclosed p in b, or b in p, with the element around both ([c86a5bf](https://github.com/taoqf/node-html-parser/commit/c86a5bfe391a9ad466a5180112710a9528706837))
* keep a div inside b ([d159c55](https://github.com/taoqf/node-html-parser/commit/d159c550915413e84d2c572da11815bdcd452836))
* keep the whole tree in clone() ([89aefd0](https://github.com/taoqf/node-html-parser/commit/89aefd093ad8a69255498c10d380809d0b3e4d5c))
* leave no child nodes when innerHTML is set to an empty string ([b9ecacd](https://github.com/taoqf/node-html-parser/commit/b9ecacdd609bb2874b339704edafb747790a7fc8))
* match tag names in selectors case-insensitively ([5ef94af](https://github.com/taoqf/node-html-parser/commit/5ef94af15d1794540aa9b653ea46682f9227ddcc))
* update documentation and tests for sibling node methods to clarify null returns for detached nodes ([a0aa045](https://github.com/taoqf/node-html-parser/commit/a0aa045a8fc3a17dab66f90ae4ab88372493de55))

### [9.0.25](https://github.com/taoqf/node-html-parser/compare/v9.0.24...v9.0.25) (2026-12-29)


### Bug Fixes

* keep the content after a void tag written in mixed case ([adb2d89](https://github.com/taoqf/node-html-parser/commit/adb2d893302911d8b3964c148f900d9e2c228231))

### [9.0.24](https://github.com/taoqf/node-html-parser/compare/v9.0.23...v9.0.24) (2026-12-28)


### Bug Fixes

* clone all children of the root element ([b84ce32](https://github.com/taoqf/node-html-parser/commit/b84ce32fdb86d21286588413d6d18639294950d8))
* close caption, colgroup and thead when their end tags are left out ([3550871](https://github.com/taoqf/node-html-parser/commit/35508710ee00862bcd5a26a603f4746045f0ea62))
* end the range of elements without an end tag where they are closed ([3d3e7f9](https://github.com/taoqf/node-html-parser/commit/3d3e7f90c6b58af9ea6a7eb7b09769fd9182fdd5))
* improve id attribute check to be case-insensitive ([ab6dcce](https://github.com/taoqf/node-html-parser/commit/ab6dcce653bffd0250a5ba16b19c291647eedd53))
* keep comment textContent as raw text ([85ab2b2](https://github.com/taoqf/node-html-parser/commit/85ab2b2cc4da644eb27c7d3312a80b8687b53093))
* keep only the last occurrence when the same node is inserted twice ([30ba411](https://github.com/taoqf/node-html-parser/commit/30ba411ddc3d7771bea5b5bec5ac608dcab065e6))
* keep the id the same as the id attribute ([e6d9a88](https://github.com/taoqf/node-html-parser/commit/e6d9a88bc5a8107a3fe47b2cddd8b147cc542f2e))
* keep the whitespace in pre and textarea in removeWhitespace() ([e01c1c8](https://github.com/taoqf/node-html-parser/commit/e01c1c85a66210d2efcebfd5c6bc11b9a6e60614))
* keep words apart in structuredText when a line break is next to an inline element ([1121722](https://github.com/taoqf/node-html-parser/commit/1121722138903d70bcd8d37f0b3b7bcc6d50460c))
* let before() and after() take the element itself ([f20aa35](https://github.com/taoqf/node-html-parser/commit/f20aa35e521033412dfe051fab5f0de37499a26f))
* quote attribute values before checking empty in setAttributes ([ad1fea6](https://github.com/taoqf/node-html-parser/commit/ad1fea6ac15d9633bed2c40ba95452a0637a4b17))
* repair many unclosed tags in linear time ([ed9533a](https://github.com/taoqf/node-html-parser/commit/ed9533af9d5ec7ab2fef6f84925c6ca7120a1de9))
* separate header cells and other blocks in structuredText ([76870e1](https://github.com/taoqf/node-html-parser/commit/76870e19da0105928e624fffe8a8a588a219e77a))
* take the old children out when textContent is set ([1cb1259](https://github.com/taoqf/node-html-parser/commit/1cb1259a5ecf343209dc16365d383aa03904b331))
* throw on a missing node in before() and after() of the last child ([7b16293](https://github.com/taoqf/node-html-parser/commit/7b1629327d2c8c1d7be34ff20ebee13a09fadeec))

### [9.0.23](https://github.com/taoqf/node-html-parser/compare/v9.0.22...v9.0.23) (2026-12-23)


### Bug Fixes

* an element without a parent is its own first and last child ([70e6d83](https://github.com/taoqf/node-html-parser/commit/70e6d831d55e11b4cee5509e01c2750cb0c13649))
* let closest() see siblings and all children ([8da9403](https://github.com/taoqf/node-html-parser/commit/8da940321ce5bd64535d4ae4335a1089c945e2ec))
* move nodes that replaceWith() and set_content() put in the tree ([0e07e0c](https://github.com/taoqf/node-html-parser/commit/0e07e0c7477d2eb1faaf58f5aa50f6b5dbd91016))
* take :scope in closest() as the element it is called on ([ae3ddf2](https://github.com/taoqf/node-html-parser/commit/ae3ddf20f892fee87933942cd5ada91945874819))

### [9.0.22](https://github.com/taoqf/node-html-parser/compare/v9.0.21...v9.0.22) (2026-12-14)


### Bug Fixes

* clear the id when setAttributes() gets none ([6d05308](https://github.com/taoqf/node-html-parser/commit/6d053087d5e2a845341ea7fe501d638a6dfd7d56)), closes [#370](https://github.com/taoqf/node-html-parser/issues/370)
* end comments where the HTML spec does and stop rescanning unclosed ones ([ccdd2c6](https://github.com/taoqf/node-html-parser/commit/ccdd2c6c3e9acf74d9f897eaed26e89b037298ef))
* update the parents in exchangeChild() ([421bb1f](https://github.com/taoqf/node-html-parser/commit/421bb1ffb4717e3861d433d434fb06f9afc3fcdd)), closes [#369](https://github.com/taoqf/node-html-parser/issues/369)

### [9.0.21](https://github.com/taoqf/node-html-parser/compare/v9.0.20...v9.0.21) (2026-12-13)


### Bug Fixes

* close an open heading when a heading of another level starts ([6162a60](https://github.com/taoqf/node-html-parser/commit/6162a6031702269da36e6d460b87ac5203ef08b5))
* close an open p when a center, dir, listing, plaintext, summary or xmp starts ([275ef82](https://github.com/taoqf/node-html-parser/commit/275ef82cfd7ad54ac8d273984287325ff6bd396c))
* keep script and style content as raw text when it is set ([ec3000c](https://github.com/taoqf/node-html-parser/commit/ec3000c24b65acc36d25068d118702b8e89f005e))

### [9.0.20](https://github.com/taoqf/node-html-parser/compare/v9.0.19...v9.0.20) (2026-12-12)


### Bug Fixes

* close an open p when an li, dt or dd starts ([76a1051](https://github.com/taoqf/node-html-parser/commit/76a105164a13ac66169ac02f3c351ea8009ed472))
* closest() no longer throws on pseudo-classes that read children ([305d19d](https://github.com/taoqf/node-html-parser/commit/305d19d8778d51a0caa845a69ab5695b1e278493))
* closest() no longer throws on pseudo-classes that read children ([44a3204](https://github.com/taoqf/node-html-parser/commit/44a3204bebffd71782ec07dee8ba1e3ae33f3c58))
* keep css-select 5 query behavior after the css-select 7 upgrade ([8aa319f](https://github.com/taoqf/node-html-parser/commit/8aa319f2661c882cdf5a1cca1e4c8fed9e57f0e3))
* keep the first of duplicate attributes, even when it has no value ([060e772](https://github.com/taoqf/node-html-parser/commit/060e772af9f57fb3451f2d93c0ed7d1519f620c4))
* read id and class when no whitespace comes before them ([53390f5](https://github.com/taoqf/node-html-parser/commit/53390f59fa0b9f2e2c9fc8e9813f1707c618cdf5))

### [9.0.19](https://github.com/taoqf/node-html-parser/compare/v9.0.18...v9.0.19) (2026-12-12)

### [9.0.18](https://github.com/taoqf/node-html-parser/compare/v9.0.17...v9.0.18) (2026-12-11)


### Bug Fixes

* classList.add and remove take several class names, add rejects empty ones ([de8ce0d](https://github.com/taoqf/node-html-parser/commit/de8ce0d3c9220c1b55029eef1f2411e26ed648db))
* close rt and rp when their end tags are omitted ([afcef66](https://github.com/taoqf/node-html-parser/commit/afcef66afe2905de86eccf8f4c4a19e613aabb6d))
* parse attribute names with any character the HTML spec allows ([2ec68f9](https://github.com/taoqf/node-html-parser/commit/2ec68f9290178064e412de10a7af07b51c20dd48))
* split classes and find the end of a tag with the same whitespace rules ([8296144](https://github.com/taoqf/node-html-parser/commit/82961446739e4aabf234254a1902a00c6eae802e))

### [9.0.17](https://github.com/taoqf/node-html-parser/compare/v9.0.16...v9.0.17) (2026-12-09)


### Bug Fixes

* classList.toggle accepts force and returns whether the class is present ([4803902](https://github.com/taoqf/node-html-parser/commit/48039027f73ebc305aaae75dcc6c06d885418793))

### [9.0.16](https://github.com/taoqf/node-html-parser/compare/v9.0.15...v9.0.16) (2026-12-08)


### Bug Fixes

* close an open p before block elements, as the HTML spec does ([9e7e6b5](https://github.com/taoqf/node-html-parser/commit/9e7e6b5a0e3a4c9fef420c452a03fc70f05c6639))
* enhance raw-text and RCDATA parsing for unclosed elements and regex handling ([f529cce](https://github.com/taoqf/node-html-parser/commit/f529cce8fab498b464ec7d946b76f5f19994e421))
* keep unclosed template/math/svg/frameset at end of input ([8d1ee7b](https://github.com/taoqf/node-html-parser/commit/8d1ee7b61a2f9dd5c1ff311171dc04b85f12add1))
* parse raw-text/RCDATA element content as text ([c677f19](https://github.com/taoqf/node-html-parser/commit/c677f19217136a3b6b8471ad9c1d4015b1e7197f))
* update import path for node-html-parser in benchmark test ([e176a0c](https://github.com/taoqf/node-html-parser/commit/e176a0cf5148b9291abd27adb936dfb62ff0fd5e))

### [9.0.15](https://github.com/taoqf/node-html-parser/compare/v9.0.14...v9.0.15) (2026-12-07)


### Bug Fixes

* classList.replace keeps the class position and ignores a missing class ([1c56f0f](https://github.com/taoqf/node-html-parser/commit/1c56f0f2fea2943102839485b396d75c1aa581ee))
* update the same Set in classList.replace and keep adding a missing class ([09e6afb](https://github.com/taoqf/node-html-parser/commit/09e6afb0ae730515e143f173da42b613a88ef6d4))

### [9.0.14](https://github.com/taoqf/node-html-parser/compare/v9.0.13...v9.0.14) (2026-12-06)


### Bug Fixes

* read id and classList from the id and class attributes only ([fd6dddf](https://github.com/taoqf/node-html-parser/commit/fd6dddf91bd8bd7fab1a1954396c12fa98a79948))

### [9.0.13](https://github.com/taoqf/node-html-parser/compare/v9.0.12...v9.0.13) (2026-12-06)

### [9.0.12](https://github.com/taoqf/node-html-parser/compare/v9.0.11...v9.0.12) (2026-12-05)


### Bug Fixes

* leave comments out of text and textContent ([393cb96](https://github.com/taoqf/node-html-parser/commit/393cb96430531f53c2990e124bb90a9894552832))

### [9.0.11](https://github.com/taoqf/node-html-parser/compare/v9.0.10...v9.0.11) (2026-12-05)


### Bug Fixes

* close option and optgroup when their end tags are omitted ([4ffd8a3](https://github.com/taoqf/node-html-parser/commit/4ffd8a35351a59cab5c7bd0057d80839090724b7))
* give the ESM entry its own type declarations for nodenext ([e55ffe3](https://github.com/taoqf/node-html-parser/commit/e55ffe349819631b72fea1d8dd65b2c5f9898e02))
* improve handling of raw attributes and ensure proper formatting for first attribute ([e492d71](https://github.com/taoqf/node-html-parser/commit/e492d7176237d671402d2a29b0f6ed3558e75523))
* keep the whitespace before the first attribute in toString() ([f1b8ffc](https://github.com/taoqf/node-html-parser/commit/f1b8ffc0dcea333b773e1cd0d2ba955d202c71e8)), closes [#300](https://github.com/taoqf/node-html-parser/issues/300)
* read only own attribute keys ([#340](https://github.com/taoqf/node-html-parser/issues/340)) ([6d56346](https://github.com/taoqf/node-html-parser/commit/6d563468b83be007b20ae2d805890be4bea81429))

### [9.0.10](https://github.com/taoqf/node-html-parser/compare/v9.0.9...v9.0.10) (2026-12-03)


### Bug Fixes

* update repository URLs in package.json to correct references ([107a6be](https://github.com/taoqf/node-html-parser/commit/107a6bebd6e4b771c108711db6996f935f0871dd))

### [9.0.9](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.8...v9.0.9) (2026-12-03)


### Bug Fixes

* change publish flow to iodc ([4224c7e](https://github.com/taoqf/node-fast-html-parser/commit/4224c7e53018d4ea8ffbabcd6510e82f79217fc8))
* update publish workflow and release guide for OIDC support ([46e0492](https://github.com/taoqf/node-fast-html-parser/commit/46e0492343db320d0200706bf71f45eb328bf048))

### [9.0.8](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.7...v9.0.8) (2026-12-03)


### Bug Fixes

* case-insensitive removeAttribute and id sync ([0ae2f36](https://github.com/taoqf/node-fast-html-parser/commit/0ae2f36d52ad44af7726adac18148b54ea7f7a84))
* do not decode entities in script and style text ([61189c1](https://github.com/taoqf/node-fast-html-parser/commit/61189c1755235d0a919b95ea649e347fba3d9a23))
* do not decode entities in the text of script and style ([09ad85d](https://github.com/taoqf/node-fast-html-parser/commit/09ad85d3a9607fd3b529dc143e671cbcacfd5155))
* keep classList in sync with the class attribute ([0236faf](https://github.com/taoqf/node-fast-html-parser/commit/0236faf9d1b82fe52840a5a4750c6ed6eb302920))

### [9.0.7](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.6...v9.0.7) (2026-11-06)


### Bug Fixes

* make querySelectorAll linear in sibling count and safe on deep nesting ([e0e109a](https://github.com/taoqf/node-fast-html-parser/commit/e0e109a4f11c55f53ace2e87e408599d0ee24397)), closes [#332](https://github.com/taoqf/node-fast-html-parser/issues/332)

### [9.0.6](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.5...v9.0.6) (2026-10-30)


### Bug Fixes

* decode attribute values with the HTML attribute rules for character references ([41b773c](https://github.com/taoqf/node-fast-html-parser/commit/41b773c01b9299e27b61d9727c877c5b1ba9f614))
* don't indent structuredText blocks that follow whitespace-only text ([5ce4d8d](https://github.com/taoqf/node-fast-html-parser/commit/5ce4d8d1e5b6e84e31c525963c66a8ee3f53270f))
* keep a trailing slash in an unquoted attribute value ([b512399](https://github.com/taoqf/node-fast-html-parser/commit/b5123999722908830e32e52b2bc600084dd0e44f))
* serialize elements iteratively so deep nesting does not overflow the stack ([75286bc](https://github.com/taoqf/node-fast-html-parser/commit/75286bc23ffd39b472651df97f79174e31d14c95)), closes [#324](https://github.com/taoqf/node-fast-html-parser/issues/324)

### [9.0.5](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.4...v9.0.5) (2026-10-19)


### Bug Fixes

* avoid repeated scans during unclosed-tag repair ([01bd548](https://github.com/taoqf/node-fast-html-parser/commit/01bd548962093c4ba2e9783b908ce74e2c4eeb4e))
* close optional table tags at section boundaries ([23fe6ab](https://github.com/taoqf/node-fast-html-parser/commit/23fe6ab337e8e4f2e894d79188804212cff48d69))
* keep omitted table rows and sections as siblings ([461a468](https://github.com/taoqf/node-fast-html-parser/commit/461a468557be5ae1ae7553142127a9de8b8d6db8))

### [9.0.4](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.3...v9.0.4) (2026-09-07)

### [9.0.3](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.2...v9.0.3) (2026-09-03)


### Bug Fixes

* encode special characters in HTMLElement textContent setter ([48eb649](https://github.com/taoqf/node-fast-html-parser/commit/48eb649d10816ad85f45723ea452f888a87a3649))
* keep attributes whose name starts with an underscore ([3aff8be](https://github.com/taoqf/node-fast-html-parser/commit/3aff8bec8c54ec202e632ac8def875338b051983)), closes [#129](https://github.com/taoqf/node-fast-html-parser/issues/129) [#129](https://github.com/taoqf/node-fast-html-parser/issues/129) [#206](https://github.com/taoqf/node-fast-html-parser/issues/206)
* stop appending a stray '<' to unterminated block-text elements ([48300fe](https://github.com/taoqf/node-fast-html-parser/commit/48300fe237a210096641af6de96aae02bc18d8be))

### [9.0.2](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.1...v9.0.2) (2026-08-28)


### Bug Fixes

* avoid O(n^2) text node append during parse ([6aba40e](https://github.com/taoqf/node-fast-html-parser/commit/6aba40e10c911743651e4cb32b809d0a5425f74a)), closes [#317](https://github.com/taoqf/node-fast-html-parser/issues/317)
* update test scripts for improved execution flow ([c36ab5a](https://github.com/taoqf/node-fast-html-parser/commit/c36ab5a242ac0f9d5b2b280ffc81163ebf264d58))

### [9.0.1](https://github.com/taoqf/node-fast-html-parser/compare/v9.0.0...v9.0.1) (2026-07-29)


### Bug Fixes

* use tsc generate dts rather than rolldown ([081186d](https://github.com/taoqf/node-fast-html-parser/commit/081186dab912385da18b1c6be540028f68322d17))

## [9.0.0](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.4...v9.0.0) (2026-07-06)


### ⚠ BREAKING CHANGES

* #311 pack usingtsdown

### Features

* [#311](https://github.com/taoqf/node-fast-html-parser/issues/311) pack usingtsdown ([48dfd69](https://github.com/taoqf/node-fast-html-parser/commit/48dfd6980ac58cd7d578df84798f0863acfbb080))

### [8.0.4](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.3...v8.0.4) (2026-06-29)


### Bug Fixes

* serialize attributes through quoteAttribute in removeWhitespace ([a260798](https://github.com/taoqf/node-fast-html-parser/commit/a26079849fef4dd683133a24e13df14590d4f250))

### [8.0.3](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.2...v8.0.3) (2026-06-22)


### Bug Fixes

* preserve consecutive backslashes in attribute values ([712ee25](https://github.com/taoqf/node-fast-html-parser/commit/712ee25a3e0974909b674873786a87b3030eb069)), closes [#306](https://github.com/taoqf/node-fast-html-parser/issues/306) [#62](https://github.com/taoqf/node-fast-html-parser/issues/62)

### [8.0.2](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.1...v8.0.2) (2026-06-21)


### Bug Fixes

* preserve backslashes in attribute values during serialization and round-trip parsing [#306](https://github.com/taoqf/node-fast-html-parser/issues/306) ([a9882b2](https://github.com/taoqf/node-fast-html-parser/commit/a9882b245d2a1e1adfe6b3a61d6f3fa3bfbb3e32))
* update casing of HTML tag names in usage example [#289](https://github.com/taoqf/node-fast-html-parser/issues/289) ([801d278](https://github.com/taoqf/node-fast-html-parser/commit/801d278d6b23c99b196461590dbbf3f60339a22d))

### [8.0.1](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.0...v8.0.1) (2026-06-20)


### Bug Fixes

* refactor: update import statements to use type keyword for Options and decodeHTML function [#308](https://github.com/taoqf/node-fast-html-parser/issues/308) ([000ec5d](https://github.com/taoqf/node-fast-html-parser/commit/000ec5daa4667f306c6efa8aa4d42c3191c8a193))

## [8.0.0](https://github.com/taoqf/node-fast-html-parser/compare/v7.1.1...v8.0.0) (2026-06-20)


### ⚠ BREAKING CHANGES

* replace dependences he to entities

### Features

* replace dependences he to entities ([97fe577](https://github.com/taoqf/node-fast-html-parser/commit/97fe5775b1202e35c6bb3b092740bb129c9a414a))

### [7.1.1](https://github.com/taoqf/node-fast-html-parser/compare/v8.0.0...v7.1.1) (2026-06-20)

## [7.1.0](https://github.com/taoqf/node-fast-html-parser/compare/v7.0.2...v7.1.0) (2026-03-03)


### Features

* add option closeAllOnClosing ([44c900a](https://github.com/taoqf/node-fast-html-parser/commit/44c900acc01b8923eb9e45c7b13d6bd148a8e9cd)), closes [#294](https://github.com/taoqf/node-fast-html-parser/issues/294)
* add preserveTagNesting option to maintain invalid HTML nesting [#295](https://github.com/taoqf/node-fast-html-parser/issues/295) ([d604652](https://github.com/taoqf/node-fast-html-parser/commit/d604652cc7c963118ba16ec6bda1f4e01fb81c9e))


### Bug Fixes

* add missing dev dependency: yarn ([8679d32](https://github.com/taoqf/node-fast-html-parser/commit/8679d3231e6dc1c93f99921d16b728aa9a578ce5))

### [7.0.2](https://github.com/taoqf/node-fast-html-parser/compare/v7.0.1...v7.0.2) (2026-01-07)


### Bug Fixes

* [#227](https://github.com/taoqf/node-fast-html-parser/issues/227) ([51528c4](https://github.com/taoqf/node-fast-html-parser/commit/51528c41ef2648d6c4dc1aecd14ee9d2b0083c4f))
* [#294](https://github.com/taoqf/node-fast-html-parser/issues/294) Closing tag is missing but valid HTML is still not parseable ([950865f](https://github.com/taoqf/node-fast-html-parser/commit/950865fab5f4df7853b36712869b71c90f4d3a1b))
* add missing dev dependency: yarn ([6d73ea3](https://github.com/taoqf/node-fast-html-parser/commit/6d73ea37c48f4170c35907869ba410c5122a9a1f))
* test valid.js ([a81fc46](https://github.com/taoqf/node-fast-html-parser/commit/a81fc46fab2507615b0362150d62568a6f52ee4e))

### [7.0.1](https://github.com/taoqf/node-fast-html-parser/compare/v7.0.0...v7.0.1) (2024-12-26)


### Bug Fixes

* upgrade node version ([efd77ff](https://github.com/taoqf/node-fast-html-parser/commit/efd77ff93593922512b12216984ba778b2f46593))

## [7.0.0](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.14...v7.0.0) (2024-12-26)


### ⚠ BREAKING CHANGES

* fix #277, for that change estarget to es6

### Features

* fix [#277](https://github.com/taoqf/node-fast-html-parser/issues/277), for that change estarget to es6 ([432a3e7](https://github.com/taoqf/node-fast-html-parser/commit/432a3e71ba219e76188bcc2e89e525e40911d164))


### Bug Fixes

* add tests for [#227](https://github.com/taoqf/node-fast-html-parser/issues/227) ([5856ee2](https://github.com/taoqf/node-fast-html-parser/commit/5856ee2ef2a0dfef43d75f6d4d13c37c213f25cf))

### [6.1.14](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.13...v6.1.14) (2024-05-14)


### Bug Fixes

* [#274](https://github.com/taoqf/node-fast-html-parser/issues/274) ([fef574d](https://github.com/taoqf/node-fast-html-parser/commit/fef574da98ce224980ce6fb9f9ea033d3331a161))

### [6.1.13](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.12...v6.1.13) (2024-03-29)


### Bug Fixes

* add rawTagName [#269](https://github.com/taoqf/node-fast-html-parser/issues/269) [#270](https://github.com/taoqf/node-fast-html-parser/issues/270) ([9ac642d](https://github.com/taoqf/node-fast-html-parser/commit/9ac642d7b6a97c84fd4471b8eaa0bd9debf5e325))

### [6.1.12](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.11...v6.1.12) (2023-12-25)


### Bug Fixes

* [#258](https://github.com/taoqf/node-fast-html-parser/issues/258) ([5a6a614](https://github.com/taoqf/node-fast-html-parser/commit/5a6a61489a62264221dde5e8f76a5d35b18d17bd))
* nullable return types of HTMLElement ([fe83c3e](https://github.com/taoqf/node-fast-html-parser/commit/fe83c3ee405b2fd973a9d46e4b2ff40f68a5471f))

### [6.1.11](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.10...v6.1.11) (2023-10-25)


### Bug Fixes

* [#254](https://github.com/taoqf/node-fast-html-parser/issues/254) ([8e4e9e0](https://github.com/taoqf/node-fast-html-parser/commit/8e4e9e0a13796ed9a39ebb930b0ee5e55b578b82))
* Fixed typo in JSDoc for HTMLElement `structure` method ([3a52ee9](https://github.com/taoqf/node-fast-html-parser/commit/3a52ee97463d8ab1f35ef7c0f08d3696bc38e5c4))

### [6.1.10](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.9...v6.1.10) (2023-09-15)


### Bug Fixes

* [#242](https://github.com/taoqf/node-fast-html-parser/issues/242) ([36670f4](https://github.com/taoqf/node-fast-html-parser/commit/36670f4bb15f18b3cdfec0484f67c4cb891f1e79))
* [#251](https://github.com/taoqf/node-fast-html-parser/issues/251) ([42365de](https://github.com/taoqf/node-fast-html-parser/commit/42365dee6b28da5ab4017508b1ba15be503f001e))

### [6.1.9](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.8...v6.1.9) (2023-09-11)


### Bug Fixes

* [#249](https://github.com/taoqf/node-fast-html-parser/issues/249) ([5a0a795](https://github.com/taoqf/node-fast-html-parser/commit/5a0a79573d51da9eccf6d13647413447eba413b1))
* test code for issue 249 ([799ee31](https://github.com/taoqf/node-fast-html-parser/commit/799ee31155a0635955b0a85e3d21ec4967223a25))

### [6.1.8](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.7...v6.1.8) (2023-09-08)


### Bug Fixes

* [#248](https://github.com/taoqf/node-fast-html-parser/issues/248) void tag ([01ff9f4](https://github.com/taoqf/node-fast-html-parser/commit/01ff9f41e416d0ef0c47bc40c282d6aeb405e100))

### [6.1.7](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.6...v6.1.7) (2023-09-08)


### Bug Fixes

* block text elements [#242](https://github.com/taoqf/node-fast-html-parser/issues/242) ([97e593c](https://github.com/taoqf/node-fast-html-parser/commit/97e593c2bdefbfefd35c2c9ccaef914517d60fe7))
* docs [#245](https://github.com/taoqf/node-fast-html-parser/issues/245) ([f656c7b](https://github.com/taoqf/node-fast-html-parser/commit/f656c7b2de2a62a9a363f797c6f03a2477e7312e))
* remove test code ([d3980c5](https://github.com/taoqf/node-fast-html-parser/commit/d3980c5fb7744d6fda4b270619bb581a19a4cb18))

### [6.1.6](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.5...v6.1.6) (2023-08-17)


### Bug Fixes

* [#203](https://github.com/taoqf/node-fast-html-parser/issues/203) ([6006c52](https://github.com/taoqf/node-fast-html-parser/commit/6006c52c20e6c3c07405c808c8d81fa78425e794))
* [#218](https://github.com/taoqf/node-fast-html-parser/issues/218) ([6f6c824](https://github.com/taoqf/node-fast-html-parser/commit/6f6c824df54fa53af47956048b42ea47cd3b53bf))
* add tests for issue [#242](https://github.com/taoqf/node-fast-html-parser/issues/242) ([7615e27](https://github.com/taoqf/node-fast-html-parser/commit/7615e27e3eea47142beff11101d293c4f93cb6ce))
* do not decode special chractors [#240](https://github.com/taoqf/node-fast-html-parser/issues/240) ([cdadb13](https://github.com/taoqf/node-fast-html-parser/commit/cdadb132f681ca587d17df991d09ff8d22997f4e))
* improve constructor types [#230](https://github.com/taoqf/node-fast-html-parser/issues/230) ([24fd055](https://github.com/taoqf/node-fast-html-parser/commit/24fd055913125a964cb5aa61330376274c938035))
* more change about types [#230](https://github.com/taoqf/node-fast-html-parser/issues/230) ([2852d20](https://github.com/taoqf/node-fast-html-parser/commit/2852d20f865dc18a8dc6727d5b5e586282e7d50d))
* remove test code ([f0b176e](https://github.com/taoqf/node-fast-html-parser/commit/f0b176eb1ba5b5bc162744a37adcd18d3d64a515))

### [6.1.5](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.4...v6.1.5) (2023-02-21)

### [6.1.4](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.3...v6.1.4) (2022-11-15)


### Bug Fixes

* [#224](https://github.com/taoqf/node-fast-html-parser/issues/224) ([0719bf0](https://github.com/taoqf/node-fast-html-parser/commit/0719bf031c3fec51611f9dff922f46bfe4acb060))

### [6.1.3](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.2...v6.1.3) (2022-11-14)

### [6.1.2](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.1...v6.1.2) (2022-11-14)


### Bug Fixes

* [#224](https://github.com/taoqf/node-fast-html-parser/issues/224) ([fc367fa](https://github.com/taoqf/node-fast-html-parser/commit/fc367fa294d72794a0dea49edbd986d527a6314b))

### [6.1.1](https://github.com/taoqf/node-fast-html-parser/compare/v6.1.0...v6.1.1) (2022-09-24)


### Bug Fixes

* parse comments ([82b68ff](https://github.com/taoqf/node-fast-html-parser/commit/82b68ff9eb944e0c55ca2e0ea13fb714e2004803))

## [6.1.0](https://github.com/taoqf/node-fast-html-parser/compare/v6.0.0...v6.1.0) (2022-09-19)


### Features

* Add docs ([8a38eed](https://github.com/taoqf/node-fast-html-parser/commit/8a38eedab6b20906ee89dea86c4271960afbad2d))

## [6.0.0](https://github.com/taoqf/node-fast-html-parser/compare/v5.4.2-0...v6.0.0) (2022-09-08)


### Bug Fixes

* Preserve invalid nested A tags in AST (see [#215](https://github.com/taoqf/node-fast-html-parser/issues/215) for detail) ([374188f](https://github.com/taoqf/node-fast-html-parser/commit/374188f1c6d6c6d0567348b8e8d20957f5a93fb8))

### [5.4.2](https://github.com/taoqf/node-fast-html-parser/compare/v5.4.2-0...v5.4.2) (2022-08-30)

## [5.1.0](https://github.com/taoqf/node-fast-html-parser/compare/v4.1.5...v5.1.0) (2021-10-28)

### Features

* Exposed `HTMLElement#rawAttrs` (made public) ([34f1595](https://github.com/taoqf/node-fast-html-parser/commit/34f1595756c0974b6ae7ef5755a615f09e421f32))

## [5.0.0](https://github.com/taoqf/node-fast-html-parser/compare/v4.1.5...v5.0.0) (2021-10-10)


### ⚠ BREAKING CHANGES

* Added esm named export support ([0d4b922](https://github.com/taoqf/node-fast-html-parser/commit/0d4b922eefd6210fe802991e464b21b0c69d5f63))

### Features

* Added esm named export support (closes [#160](https://github.com/taoqf/node-fast-html-parser/issues/160) closes [#139](https://github.com/taoqf/node-fast-html-parser/issues/139)) ([0d4b922](https://github.com/taoqf/node-fast-html-parser/commit/0d4b922eefd6210fe802991e464b21b0c69d5f63))
* Added HTMLElement#getElementsByTagName ([d462e44](https://github.com/taoqf/node-fast-html-parser/commit/d462e449e7ebb00a5a43fb574133681ad5a62475))
* Improved parsing performance + matching (closes [#164](https://github.com/taoqf/node-fast-html-parser/issues/164)) ([3c5b8e2](https://github.com/taoqf/node-fast-html-parser/commit/3c5b8e2a9104b01a8ca899a7970507463e42adaf))


### Bug Fixes

* Add null to return type for HTMLElement#querySelector (closes [#157](https://github.com/taoqf/node-fast-html-parser/issues/157)) ([2b65583](https://github.com/taoqf/node-fast-html-parser/commit/2b655839bd3868c41fb19cae5786ca097565bc7f))
* blockTextElements incorrectly matching partial tag (detail) (fixes [#156](https://github.com/taoqf/node-fast-html-parser/issues/156) fixes [#124](https://github.com/taoqf/node-fast-html-parser/issues/124)) ([6823349](https://github.com/taoqf/node-fast-html-parser/commit/6823349fdf1809c7484c70d948aa24930ef4983f))
