## v1.8 --------------------------------------------------------------------- NEW

  # 3.4 The market map
    - Correct note about Leaflet and include explanation on what Leaflet is.

## v1.7 ---------------------------------------------------------------------

  # Other
    - Fixed image loading issue

  # 3.3 Filters that live in the URL
    - Changed the tutorial from 1 step to 4 steps.
    - Remove the user practice test

## v1.6 ---------------------------------------------------------------------

  # Other
    - Add instructions to create the folder directory and save sample images into the folder.

  # 3.1 Where your code runs
    - Add comments into the code box, explain 'use client' and when its used
    - Add explanation on the meaning "hydrate"
    - Step 3, tell the user to place console.log('share button') under the const
    - Add explanation on why the user is seeing 5 outputs of 'share button';

## v1.5 ---------------------------------------------------------------------

  # 2.3 Route groups and nested layouts
    - Small note added regarding closed div tags in 2.2
    - Add another git instruction to create a file layout.tsx in app/(site)
    - Have two codes in the box below that have the changes in layout.tsx (app and app/(site))

## v1.4 ---------------------------------------------------------------------

  # 2.2 A page for every market
    - NextJs failed to incorporate Suspense early on. Added to step 2+

## v1.3 ---------------------------------------------------------------------

  # Styling
    - Sidebar navigation is too short. Expand the width and add a left padding to keep the scroll bar overlapping with any content.
    - Code boxes should have a max height of 750px, otherwise they need to scroll.
    - Below when testing the user, add a solution button.

  # 2.1 Sample data and the markets list
    - Define what 'seed' is and add a copy button to the code. Any code that purely data related can be copied.
    - Remove the your turn where we add data. We already understand objects at this point and is time consuming.

## v1.2 ---------------------------------------------------------------------

  # Styling
    - Change the title of the site to "BuildMyself - Learn Next.JS"
    - Remove 'RouteDesk' in the intro (the app name is 'MarketMap')
    - The visual demonstration below "A market guide you'd actually use" should extend under both columns.
    - Make the headers of each step stand out more
    - The navigation on the left should include a dropdown of the substeps when clicked.
        - Example: When "Your first app" is clicked, show the 4 steps and a checkmark if it was completed or not.

## v1.1 ---------------------------------------------------------------------

  # Styling
    - The white boxes that have the folder/file should include the root folder to mminimize confusion
    - For new files, make sure above the code you explain in simple instructions. For example, "in /.gitignore, add this to the bottom:"
    - If adding/modifying multiple files at once, use clickable tabs above the code. For example, 1.3 has three files so show the code in each. 3 tabs, one code box.
    - Whenever you give an instruction to the user, place it in its own box to seperate it from explanations
    - There's a problem "No inputs were found in config file 'c:/WebFiles/Github/BuildMyself-Learn_NextJS-studies/tsconfig.json'. Specified 'include' paths were '["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts",".next/dev/types/**/*.ts","**/*.mts"]' and 'exclude' paths were '["node_modules"]'." Fix this.

  ## 0.1 Install the tools
    - Make a table with two columns (Command, Version/output)
    - This should be step 0.3

  ## 0.2 Check the React you need
    - Title should be labeled "Prerequisits", not "Check the React you need"
    - Include a list of the tools (and links to install them)
    - Seperate skills needed (ie, Javascript, HTML, Basic React, Git, etc.) and Tools to install
    - This should be step 0.1

  ## 0.3 Read the rules and set your pace
    - Title should be "Learn whats happening, not focusing on completion!"
    - Include a note that this is not a timed lesson, so set your pace and learn!
    - Include a note the "/" is the root folder, which is "marketmap"
    - This should be step 0.2

  # 1 Your first app
    - At the bottom of each step, give 1-3 questions and an answer for each an interviewer may ask regarding the steps.
    - Questions should not be over-complicated. 

  ## 1.1 Create the app and the two logs
    - After the command "cd marketmap", include the "git init -y" command. They don't need a github account
    - Write a warning box in red to avoid sharing the .env file on github as it often contains senistive data. Use .env.test or .env.example
    - Before you run the git commands, tell the user to create an empty github repository first called 'marketmap'. Setting to 'private' is optional.

  ## 1.2 Tour the files and clear the template
    - In next.config.ts (as create-next-app writes it, plus comments; leave yours as it is), remove the bracket comment above.

  ## 1.3 Add pages and a shared header
    - When you give a code like `<a href="/about">`, give the entire tag code `<a href="/about">About</a>` and place it in a box to copy

  ## 1.4 Style it, then build it
    - Place a caution box (orange) stating your VSC may say 'Unknown at rule @theme' or 'Unknown at rule @apply'. Tailwind should load regardless
