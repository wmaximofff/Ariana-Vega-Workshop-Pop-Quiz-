//1.  Create and connect an `index.js` file to `index.html`.
//2.  Create a `score` variable to keep track of how many questions the user answers correctly.
        // because the score will change it should be a let variable
//3.  Prompt the user to answer at least 3 multiple choice questions.
        //need three prompts, so I need something that captures their answer and the question?
    //1. Each question should have at least 2 choices.
        // create two options for users
    //2. Validate the user's input each time.
        //if else, if correct answer, else incorrect
    //3. Update the `score` if the user answers correctly.
        // score needs to go up by 1, score + 1
//4.  After the quiz, show the user a different message depending on their performance.
    //There should be distinct messages for at least these scenarios:
    //1. The user answered 0 questions correctly.
        // "Please come to office hours!"
    //2. The user answered all questions correctly.
        // "Excellent job! Well done!"
    //3. The user answered some questions correctly.
        // "Study more and you'll get them all right!" 

    let score = 0

    let studentAnswer;
    let answer;

    //Question 1
    studentAnswer = prompt (`Are cats known as felines?
    [1] Yes
    [2] No
    `);

    answer = Number(studentAnswer);

    if (answer === 1) {
      alert ("Correct!");
      score = score + 1;
    } else {
      alert ("Incorrect. Cats are known as felines.");
    }

    //Question 2
    studentAnswer = prompt (`What is the national animal of Scotland?
      [1] Unicorn
      [2] Lion
    `);

    answer = Number(studentAnswer);

    if (answer === 1) {
      alert ("Correct!");
      score = score + 1;
    } else {
      alert ("Incorrect. Since around the 12th century Scotland's national animal has been the Unicorn.");
    }

    //Question 3
    studentAnswer = prompt (`Which Planet is the hottest in our Solar System?
      [1] The Sun
      [2] Mars
      [3] Venus
      [4] Mercury
    `);

    answer = Number(studentAnswer);

    if (answer === 3) {
      alert ("Correct!");
      score = score + 1;
    } else if (answer === 1 || answer === 2 || answer === 4) {
      alert ("Incorrect");
    }

    alert(`The Quiz is done! 
    Your final score is ${score} out of 3.
    `);

    if (score === 0) {
      alert("Please come to office hours!");
    } else if (score === 3) {
      alert("Excellent job! Well done!");
    } else {
      alert("Study more and you'll get them all right!");
    }