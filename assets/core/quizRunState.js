/* page:brak1,skala,vinklar1 fn:quizRunState deps:- src:new MC 13087 — delat körtillstånd för quiz-slutet (R2-glue: stillstånd, ingen funktion) */
        // Tillstånd för en quizsväng: högst quizLimit (20, se generateQuizQuestion) visade
        // frågor, eller tills frågemängden är visad — det som händer först.
        // quizRun = frågorna som visats, i den ordning de visades — startar med
        // fråga 0 eftersom alla tre sidor visar den statiskt i html:en från början.
        const quizRun = [0];
        let quizRunPos = 1;
        let quizOver = false;
        let quizScore = 0;
        let quizAnswered = {};
        const quizSeen = { 0: true };
        let quizSeenCount = 1;
