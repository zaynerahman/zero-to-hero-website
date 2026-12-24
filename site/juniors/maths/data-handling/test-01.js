// ZERO TO HERO JUNIORS
// Interactive Data Handling Test 01

const questions = [
    {
        "question": "Which is the best way to collect data about favourite school lunches?",
        "options": [
            "Guess the most popular lunch",
            "Count classroom chairs",
            "Ask pupils which lunch they prefer",
            "Measure the playground"
        ],
        "answer": 2,
        "explanation": "A survey collects answers directly from the pupils."
    },
    {
        "question": "A survey records 12 votes for apples and 8 for pears. How many votes were recorded?",
        "options": [
            "20",
            "4",
            "12",
            "24"
        ],
        "answer": 0,
        "explanation": "Add the two frequencies: 12 + 8 = 20."
    },
    {
        "question": "How many votes did Football receive in the tally chart?",
        "options": [
            "4",
            "7",
            "10",
            "9"
        ],
        "answer": 3,
        "explanation": "One group of five and four extra marks make 9.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Votes: Chess seven tally marks, Tag four, Football nine\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><text x=\"180\" y=\"20\" text-anchor=\"middle\">Votes for games</text><text x=\"55\" y=\"60\" text-anchor=\"middle\">Chess</text><path d=\"M120 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M116 68l35 -22\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M175 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M184 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"55\" y=\"100\" text-anchor=\"middle\">Tag</text><path d=\"M120 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"55\" y=\"140\" text-anchor=\"middle\">Football</text><path d=\"M120 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M116 148l35 -22\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M175 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M184 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M193 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M202 125v24\" stroke=\"#334155\" stroke-width=\"2\"/></g></svg>"
    },
    {
        "question": "How many more votes did Chess receive than Tag?",
        "options": [
            "4",
            "3",
            "7",
            "11"
        ],
        "answer": 1,
        "explanation": "Chess has 7 votes and Tag has 4: 7 − 4 = 3.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Votes: Chess seven tally marks, Tag four, Football nine\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><text x=\"180\" y=\"20\" text-anchor=\"middle\">Votes for games</text><text x=\"55\" y=\"60\" text-anchor=\"middle\">Chess</text><path d=\"M120 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M116 68l35 -22\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M175 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M184 45v24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"55\" y=\"100\" text-anchor=\"middle\">Tag</text><path d=\"M120 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 85v24\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"55\" y=\"140\" text-anchor=\"middle\">Football</text><path d=\"M120 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M129 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M138 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M147 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M116 148l35 -22\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M175 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M184 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M193 125v24\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M202 125v24\" stroke=\"#334155\" stroke-width=\"2\"/></g></svg>"
    },
    {
        "question": "On which day were the most tickets sold?",
        "options": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "All equal"
        ],
        "answer": 1,
        "explanation": "18 is greater than 12 and 15.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 152\" role=\"img\" aria-label=\"Day, Tickets; Monday, 12; Tuesday, 18; Wednesday, 15\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><rect x=\"20.0\" y=\"12\" width=\"160.0\" height=\"32\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"33\" text-anchor=\"middle\">Day</text><rect x=\"180.0\" y=\"12\" width=\"160.0\" height=\"32\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"33\" text-anchor=\"middle\">Tickets</text><rect x=\"20.0\" y=\"44\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"65\" text-anchor=\"middle\">Monday</text><rect x=\"180.0\" y=\"44\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"65\" text-anchor=\"middle\">12</text><rect x=\"20.0\" y=\"76\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"97\" text-anchor=\"middle\">Tuesday</text><rect x=\"180.0\" y=\"76\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"97\" text-anchor=\"middle\">18</text><rect x=\"20.0\" y=\"108\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"129\" text-anchor=\"middle\">Wednesday</text><rect x=\"180.0\" y=\"108\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"129\" text-anchor=\"middle\">15</text></g></svg>"
    },
    {
        "question": "How many tickets were sold across the three days?",
        "options": [
            "30",
            "33",
            "48",
            "45"
        ],
        "answer": 3,
        "explanation": "12 + 18 + 15 = 45.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 152\" role=\"img\" aria-label=\"Day, Tickets; Monday, 12; Tuesday, 18; Wednesday, 15\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><rect x=\"20.0\" y=\"12\" width=\"160.0\" height=\"32\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"33\" text-anchor=\"middle\">Day</text><rect x=\"180.0\" y=\"12\" width=\"160.0\" height=\"32\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"33\" text-anchor=\"middle\">Tickets</text><rect x=\"20.0\" y=\"44\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"65\" text-anchor=\"middle\">Monday</text><rect x=\"180.0\" y=\"44\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"65\" text-anchor=\"middle\">12</text><rect x=\"20.0\" y=\"76\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"97\" text-anchor=\"middle\">Tuesday</text><rect x=\"180.0\" y=\"76\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"97\" text-anchor=\"middle\">18</text><rect x=\"20.0\" y=\"108\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"129\" text-anchor=\"middle\">Wednesday</text><rect x=\"180.0\" y=\"108\" width=\"160.0\" height=\"32\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"129\" text-anchor=\"middle\">15</text></g></svg>"
    },
    {
        "question": "How many books did Sophia read?",
        "options": [
            "8",
            "4",
            "6",
            "10"
        ],
        "answer": 0,
        "explanation": "Four circles represent 4 × 2 = 8 books.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Each circle represents two books. Amelia three circles, Sophia four, Ibrahim two\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><text x=\"180\" y=\"20\" text-anchor=\"middle\">Books read: each circle = 2 books</text><text x=\"60\" y=\"60\" text-anchor=\"middle\">Amelia</text><circle cx=\"130\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"200\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"60\" y=\"100\" text-anchor=\"middle\">Sophia</text><circle cx=\"130\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"200\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"235\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"60\" y=\"140\" text-anchor=\"middle\">Ibrahim</text><circle cx=\"130\" cy=\"135\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"135\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/></g></svg>"
    },
    {
        "question": "How many more books did Amelia read than Ibrahim?",
        "options": [
            "1",
            "4",
            "2",
            "6"
        ],
        "answer": 2,
        "explanation": "Amelia read 6 and Ibrahim read 4: 6 − 4 = 2.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Each circle represents two books. Amelia three circles, Sophia four, Ibrahim two\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><text x=\"180\" y=\"20\" text-anchor=\"middle\">Books read: each circle = 2 books</text><text x=\"60\" y=\"60\" text-anchor=\"middle\">Amelia</text><circle cx=\"130\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"200\" cy=\"55\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"60\" y=\"100\" text-anchor=\"middle\">Sophia</text><circle cx=\"130\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"200\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"235\" cy=\"95\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"60\" y=\"140\" text-anchor=\"middle\">Ibrahim</text><circle cx=\"130\" cy=\"135\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/><circle cx=\"165\" cy=\"135\" r=\"10\" fill=\"#60a5fa\" stroke=\"#334155\"/></g></svg>"
    },
    {
        "question": "How many points were scored on Thursday?",
        "options": [
            "4",
            "6",
            "8",
            "10"
        ],
        "answer": 3,
        "explanation": "The Thursday bar reaches 10 on the scale.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Bar chart: Mon 4, Tue 8, Wed 6, Thu 10\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M40 150H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"154\" text-anchor=\"middle\">0</text><path d=\"M40 128H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"132\" text-anchor=\"middle\">2</text><path d=\"M40 106H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"110\" text-anchor=\"middle\">4</text><path d=\"M40 84H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"88\" text-anchor=\"middle\">6</text><path d=\"M40 62H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"66\" text-anchor=\"middle\">8</text><path d=\"M40 40H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"44\" text-anchor=\"middle\">10</text><path d=\"M40 35V150H340\" fill=\"none\" stroke=\"#334155\"/><rect x=\"57\" y=\"106\" width=\"36\" height=\"44\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"75\" y=\"170\" text-anchor=\"middle\">Mon</text><rect x=\"132\" y=\"62\" width=\"36\" height=\"88\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\">Tue</text><rect x=\"207\" y=\"84\" width=\"36\" height=\"66\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"225\" y=\"170\" text-anchor=\"middle\">Wed</text><rect x=\"282\" y=\"40\" width=\"36\" height=\"110\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"300\" y=\"170\" text-anchor=\"middle\">Thu</text></g></svg>"
    },
    {
        "question": "How many points were scored on Monday and Wednesday altogether?",
        "options": [
            "10",
            "2",
            "8",
            "14"
        ],
        "answer": 0,
        "explanation": "Monday is 4 and Wednesday is 6: 4 + 6 = 10.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Bar chart: Mon 4, Tue 8, Wed 6, Thu 10\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M40 150H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"154\" text-anchor=\"middle\">0</text><path d=\"M40 128H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"132\" text-anchor=\"middle\">2</text><path d=\"M40 106H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"110\" text-anchor=\"middle\">4</text><path d=\"M40 84H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"88\" text-anchor=\"middle\">6</text><path d=\"M40 62H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"66\" text-anchor=\"middle\">8</text><path d=\"M40 40H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"44\" text-anchor=\"middle\">10</text><path d=\"M40 35V150H340\" fill=\"none\" stroke=\"#334155\"/><rect x=\"57\" y=\"106\" width=\"36\" height=\"44\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"75\" y=\"170\" text-anchor=\"middle\">Mon</text><rect x=\"132\" y=\"62\" width=\"36\" height=\"88\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\">Tue</text><rect x=\"207\" y=\"84\" width=\"36\" height=\"66\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"225\" y=\"170\" text-anchor=\"middle\">Wed</text><rect x=\"282\" y=\"40\" width=\"36\" height=\"110\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"300\" y=\"170\" text-anchor=\"middle\">Thu</text></g></svg>"
    },
    {
        "question": "Between Tuesday and Wednesday, how did the temperature change in degrees Celsius?",
        "options": [
            "Rose by 2°C",
            "Fell by 2°C",
            "Fell by 4°C",
            "Rose by 4°C"
        ],
        "answer": 1,
        "explanation": "The reading changed from 6°C to 4°C, a fall of 2°C.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Line graph: Mon 2, Tue 6, Wed 4, Thu 8\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M40 150H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"154\" text-anchor=\"middle\">0</text><path d=\"M40 128H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"132\" text-anchor=\"middle\">2</text><path d=\"M40 106H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"110\" text-anchor=\"middle\">4</text><path d=\"M40 84H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"88\" text-anchor=\"middle\">6</text><path d=\"M40 62H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"66\" text-anchor=\"middle\">8</text><path d=\"M40 40H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"44\" text-anchor=\"middle\">10</text><path d=\"M40 35V150H340\" fill=\"none\" stroke=\"#334155\"/><polyline points=\"75,128 150,84 225,106 300,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"75\" cy=\"128\" r=\"4\" fill=\"#2563eb\"/><text x=\"75\" y=\"170\" text-anchor=\"middle\">Mon</text><circle cx=\"150\" cy=\"84\" r=\"4\" fill=\"#2563eb\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\">Tue</text><circle cx=\"225\" cy=\"106\" r=\"4\" fill=\"#2563eb\"/><text x=\"225\" y=\"170\" text-anchor=\"middle\">Wed</text><circle cx=\"300\" cy=\"62\" r=\"4\" fill=\"#2563eb\"/><text x=\"300\" y=\"170\" text-anchor=\"middle\">Thu</text></g></svg>"
    },
    {
        "question": "What was the difference between the highest and lowest temperatures?",
        "options": [
            "4°C",
            "8°C",
            "6°C",
            "10°C"
        ],
        "answer": 2,
        "explanation": "Highest 8°C minus lowest 2°C = 6°C.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Line graph: Mon 2, Tue 6, Wed 4, Thu 8\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M40 150H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"154\" text-anchor=\"middle\">0</text><path d=\"M40 128H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"132\" text-anchor=\"middle\">2</text><path d=\"M40 106H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"110\" text-anchor=\"middle\">4</text><path d=\"M40 84H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"88\" text-anchor=\"middle\">6</text><path d=\"M40 62H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"66\" text-anchor=\"middle\">8</text><path d=\"M40 40H340\" stroke=\"#cbd5e1\"/><text x=\"24\" y=\"44\" text-anchor=\"middle\">10</text><path d=\"M40 35V150H340\" fill=\"none\" stroke=\"#334155\"/><polyline points=\"75,128 150,84 225,106 300,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"75\" cy=\"128\" r=\"4\" fill=\"#2563eb\"/><text x=\"75\" y=\"170\" text-anchor=\"middle\">Mon</text><circle cx=\"150\" cy=\"84\" r=\"4\" fill=\"#2563eb\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\">Tue</text><circle cx=\"225\" cy=\"106\" r=\"4\" fill=\"#2563eb\"/><text x=\"225\" y=\"170\" text-anchor=\"middle\">Wed</text><circle cx=\"300\" cy=\"62\" r=\"4\" fill=\"#2563eb\"/><text x=\"300\" y=\"170\" text-anchor=\"middle\">Thu</text></g></svg>"
    },
    {
        "question": "What fraction of pupils chose Football?",
        "options": [
            "1/2",
            "1/4",
            "1/3",
            "3/4"
        ],
        "answer": 0,
        "explanation": "Football occupies 180° out of 360°, which is one half.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Sports pie chart: football 180 degrees, tennis 90 degrees, swimming 90 degrees\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M100 90 L100.000 25.000 A65 65 0 0 1 100.000 155.000 Z\" fill=\"#60a5fa\" stroke=\"#334155\"/><path d=\"M100 90 L100.000 155.000 A65 65 0 0 1 35.000 90.000 Z\" fill=\"#fbbf24\" stroke=\"#334155\"/><path d=\"M100 90 L35.000 90.000 A65 65 0 0 1 100.000 25.000 Z\" fill=\"#86efac\" stroke=\"#334155\"/><rect x=\"185\" y=\"33\" width=\"16\" height=\"16\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"208\" y=\"46\">Football (180°)</text><rect x=\"185\" y=\"73\" width=\"16\" height=\"16\" fill=\"#fbbf24\" stroke=\"#334155\"/><text x=\"208\" y=\"86\">Tennis (90°)</text><rect x=\"185\" y=\"113\" width=\"16\" height=\"16\" fill=\"#86efac\" stroke=\"#334155\"/><text x=\"208\" y=\"126\">Swimming (90°)</text></g></svg>"
    },
    {
        "question": "If 40 pupils chose one sport each, how many chose Tennis?",
        "options": [
            "5",
            "20",
            "30",
            "10"
        ],
        "answer": 3,
        "explanation": "Tennis occupies 90° out of 360°, or one quarter. 40 ÷ 4 = 10.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" role=\"img\" aria-label=\"Sports pie chart: football 180 degrees, tennis 90 degrees, swimming 90 degrees\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M100 90 L100.000 25.000 A65 65 0 0 1 100.000 155.000 Z\" fill=\"#60a5fa\" stroke=\"#334155\"/><path d=\"M100 90 L100.000 155.000 A65 65 0 0 1 35.000 90.000 Z\" fill=\"#fbbf24\" stroke=\"#334155\"/><path d=\"M100 90 L35.000 90.000 A65 65 0 0 1 100.000 25.000 Z\" fill=\"#86efac\" stroke=\"#334155\"/><rect x=\"185\" y=\"33\" width=\"16\" height=\"16\" fill=\"#60a5fa\" stroke=\"#334155\"/><text x=\"208\" y=\"46\">Football (180°)</text><rect x=\"185\" y=\"73\" width=\"16\" height=\"16\" fill=\"#fbbf24\" stroke=\"#334155\"/><text x=\"208\" y=\"86\">Tennis (90°)</text><rect x=\"185\" y=\"113\" width=\"16\" height=\"16\" fill=\"#86efac\" stroke=\"#334155\"/><text x=\"208\" y=\"126\">Swimming (90°)</text></g></svg>"
    },
    {
        "question": "Find the mean of 4, 6, 8 and 10.",
        "options": [
            "6",
            "8",
            "7",
            "28"
        ],
        "answer": 2,
        "explanation": "Add to get 28, then divide by 4: 7."
    },
    {
        "question": "What is the range of 3, 7, 7, 9 and 14?",
        "options": [
            "7",
            "11",
            "10",
            "14"
        ],
        "answer": 1,
        "explanation": "Highest minus lowest: 14 − 3 = 11."
    },
    {
        "question": "A fair six-sided die is rolled once. What is the probability of rolling a 4?",
        "options": [
            "1/6",
            "1/4",
            "1/2",
            "5/6"
        ],
        "answer": 0,
        "explanation": "There is one favourable outcome out of six equally likely outcomes."
    },
    {
        "question": "A bag contains 3 red and 5 blue counters. One is chosen at random. What is the probability of blue?",
        "options": [
            "3/8",
            "1/5",
            "5/8",
            "5/3"
        ],
        "answer": 2,
        "explanation": "There are 5 blue counters out of 8 counters altogether."
    },
    {
        "question": "The mean of four scores is 9. Three scores are 7, 8 and 10. What is the fourth score?",
        "options": [
            "9",
            "11",
            "10",
            "12"
        ],
        "answer": 1,
        "explanation": "Total = 4 × 9 = 36. Known scores total 25. Missing score = 36 − 25 = 11."
    },
    {
        "question": "A club sold 24 tickets on Monday, 18 on Tuesday and twice as many on Wednesday as on Tuesday. What was the mean daily number of tickets?",
        "options": [
            "24",
            "28",
            "30",
            "26"
        ],
        "answer": 3,
        "explanation": "Wednesday = 36. Total = 24 + 18 + 36 = 78. Mean = 78 ÷ 3 = 26."
    }
];

// TEST VARIABLES

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeRemaining = 25 * 60;
let timerInterval = null;
let deadline = null;
let timedMode = true;
let testFinished = false;

const get = id => document.getElementById(id);

// START BUTTONS

get("start-test").disabled = false;
get("start-untimed-test").disabled = false;

get("start-test").addEventListener("click", () => startTest(true));

get("start-untimed-test").addEventListener("click", () => startTest(false));

// START TEST

function startTest(useTimer) {

    clearInterval(timerInterval);

    timedMode = useTimer;
    currentQuestion = 0;
    userAnswers = Array(questions.length).fill(null);
    timeRemaining = 25 * 60;
    testFinished = false;

    get("test-start").hidden = true;
    get("test-results").hidden = true;
    get("test-review").hidden = true;
    get("test-area").hidden = false;

    renderQuestion();
    updateProgress();

    if (timedMode) {
        deadline = Date.now() + 25 * 60 * 1000;
        updateTimer();
        timerInterval = setInterval(updateTimer, 1000);
    } else {
        get("test-timer").textContent = "Untimed";
    }

    get("test-area").scrollIntoView({
        behavior: "smooth"
    });
}

// COUNTDOWN TIMER

function updateTimer() {

    timeRemaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
    );

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    get("test-timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeRemaining <= 0) {
        finishTest();
    }
}

// DISPLAY QUESTION

function renderQuestion() {

    const item = questions[currentQuestion];

    get("question-counter").textContent =
        `${currentQuestion + 1} of ${questions.length}`;

    get("question-label").textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

    get("question-text").textContent = item.question;

    const diagram = get("question-diagram");
    diagram.innerHTML = item.diagram || "";
    diagram.hidden = !item.diagram;

    const container = get("answer-options");

    container.innerHTML = "";

    item.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        const selected = userAnswers[currentQuestion] === index;

        button.setAttribute("aria-pressed", selected);

        if (selected) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            userAnswers[currentQuestion] = index;

            renderQuestion();
            updateProgress();

            get("answer-options").children[index].focus();

        });

        container.appendChild(button);

    });

    get("previous-question").disabled =
        currentQuestion === 0;

    get("next-question").disabled =
        currentQuestion === questions.length - 1;

    renderNavigator();
}

// PREVIOUS QUESTION

get("previous-question").addEventListener("click", () => {

    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }

});

// NEXT QUESTION

get("next-question").addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    }

});

// QUESTION NAVIGATOR

function renderNavigator() {

    const navigator = get("question-navigator");

    navigator.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "question-number-button";

        button.textContent = index + 1;

        button.setAttribute(
            "aria-label",
            `Question ${index + 1}, ${
                userAnswers[index] !== null
                ? "answered"
                : "unanswered"
            }`
        );

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
            button.setAttribute("aria-current", "step");
        }

        button.addEventListener("click", () => {

            currentQuestion = index;

            renderQuestion();

            get("question-text").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

        navigator.appendChild(button);

    });

}

// UPDATE PROGRESS

function updateProgress() {

    const answered = userAnswers.filter(
        answer => answer !== null
    ).length;

    get("answered-counter").textContent =
        `${answered} of ${questions.length}`;

    const percentage =
        (answered / questions.length) * 100;

    get("test-progress-fill").style.width =
        percentage + "%";

    document.querySelector(".test-progress-track")
        .setAttribute("aria-valuenow", answered);

}

// SUBMIT TEST

get("submit-test").addEventListener("click", () => {

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    if (unanswered > 0) {

        const confirmed = confirm(
            `You still have ${unanswered} unanswered question(s). Are you sure you want to finish?`
        );

        if (!confirmed) return;

    }

    finishTest();

});

// AUTOMATIC MARKING

function finishTest() {

    if (testFinished) return;

    testFinished = true;

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((item, index) => {

        if (userAnswers[index] === item.answer) {
            score++;
        }

    });

    const percentage =
        Math.round((score / questions.length) * 100);

    let title;
    let icon;
    let message;

    if (percentage >= 90) {

        title = "Legendary Maths Hero";
        icon = "🏆";
        message = "Outstanding work! You have demonstrated excellent data handling skills.";

    } else if (percentage >= 75) {

        title = "Super Maths Hero";
        icon = "🥇";
        message = "Fantastic achievement! Your mathematical superpowers are growing.";

    } else if (percentage >= 60) {

        title = "Rising Maths Hero";
        icon = "🥈";
        message = "Great progress! Review your answers and keep building your confidence.";

    } else if (percentage >= 40) {

        title = "Hero in Training";
        icon = "🥉";
        message = "Well done for completing the challenge. Keep practising and developing your skills.";

    } else {

        title = "Beginning Your Hero Journey";
        icon = "⭐";
        message = "Every hero starts somewhere. Review the solutions and try again when you feel ready.";

    }

    get("achievement-icon").textContent = icon;
    get("achievement-title").textContent = title;
    get("result-score").textContent =
        `${score} / ${questions.length}`;

    get("result-percentage").textContent =
        percentage + "%";

    get("result-message").textContent = message;

    get("test-area").hidden = true;
    get("test-results").hidden = false;

    buildReview();

    get("test-results").scrollIntoView({
        behavior: "smooth"
    });

}

// WORKED SOLUTIONS

function buildReview() {

    const container = get("review-content");

    container.innerHTML = "";

    questions.forEach((item, index) => {

        const correct =
            userAnswers[index] === item.answer;

        const card = document.createElement("div");

        card.className = correct
            ? "test-panel review-correct"
            : "test-panel review-incorrect";

        const selectedAnswer =
            userAnswers[index] === null
            ? "Not answered"
            : item.options[userAnswers[index]];

        card.innerHTML = `
            <h3>
                ${correct ? "✅" : "❌"}
                Question ${index + 1}
            </h3>

            <p><strong>${item.question}</strong></p>

            ${item.diagram ? `<div class="geometry-diagram">${item.diagram}</div>` : ""}

            <p>Your answer: ${selectedAnswer}</p>

            <p>
                <strong>Correct answer:</strong>
                ${item.options[item.answer]}
            </p>

            <p>
                <strong>Worked solution:</strong>
                ${item.explanation}
            </p>
        `;

        container.appendChild(card);

    });

}

// REVIEW ANSWERS

get("review-answers").addEventListener("click", () => {

    get("test-review").hidden = false;

    get("test-review").scrollIntoView({
        behavior: "smooth"
    });

});

// RESTART TEST

get("restart-test").addEventListener("click", () => {

    clearInterval(timerInterval);

    get("test-results").hidden = true;
    get("test-review").hidden = true;
    get("test-area").hidden = true;
    get("test-start").hidden = false;

    get("test-start").scrollIntoView({
        behavior: "smooth"
    });

});