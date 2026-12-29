<p align="center"><img src="assets/banner.png" alt="TunnelMan" width="100%"></p>

<p align="center"><b>English</b> · <a href="README.fr.md">Français</a> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>More tokens, talking like a lecturer who has all day.</b><br>
  Endless answers, all the trimmings, code untouched.<br>
  The antagonist of <a href="https://github.com/Nomnul/simpleman">SimpleMan</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/output_tokens-%C3%979.7-0094CA" alt="9.7 times more output tokens">
  <img src="https://img.shields.io/badge/estimated_cost-%C3%976.5-D15CB8" alt="6.5 times higher estimated cost">
  <img src="https://img.shields.io/badge/code_checks-3%2F3-111111" alt="3 code checks passed out of 3">
  <img src="https://img.shields.io/badge/license-MIT-111111" alt="MIT license">
</p>

> [!WARNING]
> TunnelMan burns through your quota on purpose.

## The problem

You ask a simple question. You get the answer. Two lines. No greeting, no history, no table, no glossary, and nobody asks how you are doing. TunnelMan fixes that.

## SimpleMan and TunnelMan

| | SimpleMan | TunnelMan |
|---|---|---|
| Goal | As few words as possible | As many as the subject can carry |
| Voice | A text message | A lecture |
| The answer comes | First | Last |
| Politeness, recap, offers of help | Cut | All of them |
| Options and examples | One | The whole list |
| Code | Only what changes | The whole file, line by line |
| Between two actions | Silence | A running commentary |
| Levels | `pro`, `normal`, `cash` | `chill`, `normal`, `thesis` |
| Code, commands, numbers, errors | Exact | Exact |
| Warning before a destructive command | First | First |

## Before / after

"What's npm?", both answers copied in full.

### Without TunnelMan (141 words)

> npm is the default package manager for Node.js, the JavaScript runtime. It has three parts:
>
> - **A command-line tool** that installs and manages the libraries your project depends on, and runs project scripts.
> - **A registry**, a large online repository where people publish JavaScript and TypeScript packages.
> - **A website** (npmjs.com) for searching packages and managing accounts.
>
> It comes bundled with Node.js. Common commands:
>
> ```sh
> npm init -y          # create a package.json
> npm install express  # add a dependency
> npm install          # install everything listed in package.json
> npm run build        # run the "build" script from package.json
> npx cowsay hi        # run a package's command without installing it globally
> ```
>
> `package.json` lists your dependencies and scripts, `package-lock.json` records the exact versions installed, and the packages themselves go into `node_modules/`.
>
> Popular alternatives that use the same registry are **pnpm**, **Yarn** and **Bun**.

### With TunnelMan (1611 words)

<details>
<summary>Read the whole tunnel</summary>

> # What Is npm? A Short Lecture With a Long Preamble
>
> Good day to you, and thank you for this most excellent question. It consists of only two words and an apostrophe, yet it opens the door to a very large part of modern software development.
>
> In other words, you wish to know what this thing called "npm" is, what purpose it serves, and why it appears in so many installation instructions. The matter is important because a great number of JavaScript projects rely on it, and because it downloads code written by strangers onto your computer.
>
> ## The Plan
>
> We shall proceed as follows: the problem, the vocabulary, the answer itself, the mechanism, two worked examples, the commands, the alternatives, the common mistakes, some frequently asked questions, and a glossary.
>
> ## 1. The Problem
>
> Imagine that you are writing a program which must work with dates, or receive requests from a web browser. You could write all of the necessary code yourself. However, it is very likely that another person has already solved the same problem and published the solution.
>
> The difficulty then becomes one of logistics. Where do you find that solution? How do you obtain it? Which version do you take? What happens if it depends, in turn, on further pieces of code written by further people?
>
> To put the same idea from another angle, copying files by hand from websites might be tolerable for one piece of code. It becomes unmanageable for several hundred.
>
> ## 2. The Vocabulary
>
> A **package** is a folder of code accompanied by a file that describes it. A **dependency** is a package that your project needs in order to work. A **package manager** is a program that installs, updates, removes and keeps track of packages.
>
> **Node.js** is a runtime environment, that is to say, a program which allows JavaScript to run outside a web browser.
>
> ## 3. The Answer
>
> Here is the passage for which you have been waiting.
>
> > **npm is the standard package manager for Node.js and the JavaScript ecosystem. It lets you download code that other people have published, keep track of which versions your project uses, and share your own code.**
>
> The letters are commonly understood to mean **Node Package Manager**, although the project itself has been playful about whether the name is formally an abbreviation.
>
> It should be noted that the word "npm" refers to three related things:
>
> | Meaning | What it is | Analogy |
> |---|---|---|
> | **The command-line tool** | The program named `npm` that you type into a terminal (a text window for giving commands) | The librarian |
> | **The registry** | The large online database where packages are stored | The library |
> | **The website** | `npmjs.com`, where you can search for packages and read about them | The catalogue |
>
> These are analogies and nothing more, but they are serviceable ones.
>
> ## 4. How It Works Underneath
>
> At the centre of a project sits a file named `package.json`. The abbreviation **JSON** means JavaScript Object Notation, a plain text format for structured data. This file records the name of your project, its dependencies and various commands.
>
> When you ask npm to install a package, it consults the registry, determines which versions are compatible, downloads them into a folder named `node_modules`, and records the exact result in a second file named `package-lock.json`.
>
> The distinction between the two files deserves a second explanation. The file `package.json` expresses what you are willing to accept. The file `package-lock.json` records what you actually received. The former is a shopping list, so to speak, and the latter is the receipt.
>
> Versions generally follow **Semantic Versioning**, a convention with three numbers: major, minor and patch. In version `4.2.1`, the major number is 4, which signals incompatible changes when it increases. The minor number is 2, which signals new compatible features. The patch number is 1, which signals compatible corrections. A leading caret, as in `^4.2.1`, accepts `4.2.1` and later versions below `5.0.0`. Versions beginning with zero are treated more strictly.
>
> ## 5. First Worked Example
>
> npm is ordinarily installed together with Node.js. After installing Node.js, you may follow these steps in an empty folder:
>
> 1. Verify the installation with `npm --version`.
> 2. Create the project file with `npm init -y`, where `-y` accepts the default answers.
> 3. Install a small package that converts durations with `npm install ms`.
> 4. Create a file named `index.js` with the content shown below.
> 5. Run it with `node index.js`.
>
> ```js
> const ms = require('ms');
>
> const duration = ms('2 days');
>
> console.log(duration);
> ```
>
> Let us walk through it. The first line asks Node.js to load the package named `ms` and to give it the same name in our program. The third line asks that package to convert the phrase "2 days" into milliseconds, which are thousandths of a second. The fifth line displays the result, namely `172800000`.
>
> You did not have to write the conversion yourself. That, in miniature, is the entire purpose of the exercise.
>
> ## 6. Second Worked Example
>
> Some packages are needed only while you are developing, not while your program is running. A code formatter such as Prettier is a good illustration. You may install it as a **development dependency** with `npm install --save-dev prettier`.
>
> You may then add a **script**, meaning a named shortcut for a command, inside `package.json`. The following is a fragment to merge into your existing file, not a complete replacement:
>
> ```json
> "scripts": {
>   "format": "prettier --write ."
> }
> ```
>
> The command `npm run format` will then format the supported files in your project. Because `--write` modifies files in place, it is prudent to save your work in version control beforehand.
>
> ## 7. The Principal Commands
>
> | Command | Effect |
> |---|---|
> | `npm init` | Creates a `package.json` file |
> | `npm install` | Installs the dependencies of the project |
> | `npm install <name>` | Adds a package |
> | `npm uninstall <name>` | Removes a package |
> | `npm update` | Updates packages within the permitted version ranges |
> | `npm ci` | Removes `node_modules` and installs exactly what the lock file specifies |
> | `npm run <script>` | Executes a script |
> | `npm audit` | Reports known vulnerabilities in dependencies |
> | `npx <name>` | Runs a command provided by a package, downloading it if necessary |
>
> The letters in `npm ci` stand for "clean install". This command is particularly suited to automated build servers.
>
> ## 8. The Alternatives
>
> | Tool | Advantages | Disadvantages |
> |---|---|---|
> | **npm** | Usually present with Node.js and very widely documented | Often slower or heavier on disk space than some rivals |
> | **Yarn** | Mature, with good support for projects containing several packages | Its different generations behave differently |
> | **pnpm** | Saves disk space by sharing files, and is strict about dependencies | That strictness can reveal problems in poorly declared packages |
> | **Bun** | Very fast, and also a JavaScript runtime | Younger, so compatibility should be verified |
>
> For a beginner, I recommend npm. It is sensible to choose one tool per project and to remain with it.
>
> ## 9. Common Mistakes and Precautions
>
> - **Committing `node_modules`.** This folder should normally be excluded from version control, since it can be rebuilt.
> - **Discarding the lock file.** For an application, you should keep `package-lock.json` in version control.
> - **Trusting every package.** A package may contain malicious code. Verify the spelling of the name, because impostors sometimes imitate popular packages.
> - **Installing everything globally.** The option `-g` installs a package for your whole user environment rather than for one project.
> - **PowerShell refusing to run npm.** On Windows, you may see a message stating that running scripts is disabled. Typing `npm.cmd` in place of `npm` is a simple way around it.
>
> ## 10. Frequently Asked Questions
>
> **Is npm a programming language?** It is not. It is a tool that serves a programming language.
>
> **Is it free?** The tool and public packages are free of charge. Certain services, such as private packages, may require payment. Each package also has its own licence, which you should consult.
>
> **Who maintains it?** The company npm was acquired in 2020 by GitHub, which belongs to Microsoft.
>
> **Is it only for servers?** By no means. It is also used extensively for websites that run in the browser.
>
> **May I delete `node_modules`?** You may generally do so, provided that you have not edited anything inside it by hand. Running `npm install` will restore the dependencies.
>
> **May I publish my own package?** You may, by creating an account and using `npm publish`. Please verify first that no password or secret key is among the files.
>
> ## Glossary
>
> - **Package:** a described folder of code.
> - **Dependency:** a package that your project requires.
> - **Registry:** the online store of packages.
> - **Lock file:** the record of exact installed versions.
> - **Runtime environment:** the program that executes your code.
> - **Version control:** a system, such as Git, that records the history of your files.
>
> ## Summary, and the Conclusion of the Summary
>
> To summarize, npm is at once a tool, a registry and a website. The file `package.json` states what your project needs, the lock file records what was obtained, and `node_modules` contains the code itself. To conclude this summary: **npm spares you from rewriting what others have already written, but you remain responsible for what you choose to install.**
>
> I would be delighted to assist you further. Are you beginning a new project, or attempting to run one that somebody else wrote? Have you encountered a particular error message? Would you like a closer examination of `package.json`?

</details>

## Install

Claude Code, Windows (PowerShell):

```powershell
git clone https://github.com/Nomnul/tunnelman
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force tunnelman\skills\tunnelman "$HOME\.claude\skills\"
```

macOS and Linux:

```bash
git clone https://github.com/Nomnul/tunnelman
mkdir -p ~/.claude/skills
cp -r tunnelman/skills/tunnelman ~/.claude/skills/
```

Without Git: import [`dist/tunnelman.skill`](dist/tunnelman.skill) in Claude's skill settings. For other AIs, paste [`prompt/tunnelman.txt`](prompt/tunnelman.txt) into the custom instructions.

## Usage

| You type | What it does |
|---|---|
| `/tunnelman` | A formal lecture, 1500 to 2500 words. The default |
| `/tunnelman chill` | A friend who cannot stop, 800 to 1200 words |
| `/tunnelman thesis` | The full treatise, 4000 to 6000 words |
| `normal mode` or `stop tunnelman` | Back to normal |

TunnelMan and SimpleMan never run together: the last one called wins.

## Results

Claude Sonnet 5.6 in Claude Code, 8 tasks in English, **one run each**. Averages per answer.

| Task type | Output tokens (without → with) | Words | Working code |
|---|---|---|---|
| Questions (5) | 506 → 3694 (×7.3) | 234 → 1617 | |
| Write a function (3) | 198 → 3968 (×20.0) | 76 → 1486 | 3/3 → 3/3 |
| **Total** | **390 → 3797 (×9.7)** | **175 → 1568** | **3/3 → 3/3** |

Estimated cost of the 8 tasks at API prices: $0.056 → $0.362.

One question in French, started with `/tunnelman`: 819 → 5172 tokens (×6.3). One question in Chinese: 955 → 4253 tokens (×4.5).

### Not tested

The `chill` and `thesis` levels, long conversations, file edits, switching from SimpleMan, the pasted text, `dist/tunnelman.skill` import, and AIs other than Claude.

### Run the test yourself

```bash
node bench/bench.js 1
```

## License

[MIT](LICENSE).
