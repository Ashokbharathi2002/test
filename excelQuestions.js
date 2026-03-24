const excelQuestions = [
    {
        question: "What is the file extension for a modern Excel workbook?",
        options: [".docx", ".xlsx", ".pptx", ".xls"],
        answer: 1
    },
    {
        question: "Which symbol must all formulas begin with?",
        options: ["+", "=", "@", "#"],
        answer: 1
    },
    {
        question: "What is the intersection of a row and a column called?",
        options: ["Table", "Box", "Cell", "Grid"],
        answer: 2
    },
    {
        question: "Which function calculates the sum of a range of numbers?",
        options: ["ADD", "TOTAL", "SUM", "COUNT"],
        answer: 2
    },
    {
        question: "How are columns identified in an Excel worksheet?",
        options: ["Numbers", "Letters", "Symbols", "Colors"],
        answer: 1
    },
    {
        question: "How are rows identified in an Excel worksheet?",
        options: ["Letters", "Numbers", "Symbols", "Decimals"],
        answer: 1
    },
    {
        question: "What is the shortcut to save a workbook?",
        options: ["Ctrl + C", "Ctrl + V", "Ctrl + S", "Ctrl + P"],
        answer: 2
    },
    {
        question: "Which function counts the number of cells containing numbers?",
        options: ["COUNT", "COUNTA", "COUNTIF", "SUM"],
        answer: 0
    },
    {
        question: "What function joins text from multiple cells into one?",
        options: ["TEXTJOIN / CONCATENATE", "MERGE", "COMBINE", "ADDTEXT"],
        answer: 0
    },
    {
        question: "Which feature allows you to copy formatting from one cell to another?",
        options: ["Format Copier", "Format Painter", "Style Cloner", "Paintbrush"],
        answer: 1
    },
    {
        question: "What does VLOOKUP stand for?",
        options: ["Variable Lookup", "Vertical Lookup", "Valid Lookup", "Value Lookup"],
        answer: 1
    },
    {
        question: "Which error appears when a column is not wide enough to display a number?",
        options: ["#N/A", "#DIV/0!", "######", "#REF!"],
        answer: 2
    },
    {
        question: "What is the purpose of absolute cell references (e.g., $A$1)?",
        options: ["To format the cell as currency", "To lock the row and column when copying the formula", "To make the cell hidden", "To delete the cell contents"],
        answer: 1
    },
    {
        question: "Which function determines the largest value in a range?",
        options: ["LARGE", "HIGHEST", "MAX", "TOP"],
        answer: 2
    },
    {
        question: "How do you select an entire column?",
        options: ["Click the row number", "Click the column letter", "Press Ctrl+A", "Double click any cell in the column"],
        answer: 1
    },
    {
        question: "What is a pivot table used for?",
        options: ["Drawing shapes", "Summarizing and analyzing large datasets", "Writing macros", "Connecting to the internet"],
        answer: 1
    },
    {
        question: "Which tab on the ribbon contains the feature to sort and filter data?",
        options: ["Insert", "Data", "Review", "View"],
        answer: 1
    },
    {
        question: "What does the function IF(A1>10, 'Yes', 'No') do?",
        options: ["Returns Yes if A1 is less than 10", "Returns No if A1 is greater than 10", "Returns Yes if A1 is greater than 10, otherwise No", "Throws an error"],
        answer: 2
    },
    {
        question: "What is Conditional Formatting?",
        options: ["Formatting applied based on specific criteria or rules", "A way to format text sizes", "A printing layout option", "Adding password protection"],
        answer: 0
    },
    {
        question: "Which shortcut key opens the 'Find and Replace' dialog?",
        options: ["Ctrl + F", "Ctrl + H", "Ctrl + R", "Both A and B"],
        answer: 3
    },
    {
        question: "What does #DIV/0! mean?",
        options: ["Formula divides by zero or an empty cell", "Name of function is misspelled", "Invalid cell reference", "Number formatting issue"],
        answer: 0
    },
    {
        question: "How can you insert a new worksheet?",
        options: ["Shift + F11", "Clicking the '+' button next to the sheet tabs", "Right-click a tab and select Insert", "All of the above"],
        answer: 3
    },
    {
        question: "Which function calculates the average of a range of cells?",
        options: ["MEAN", "MEDIAN", "AVERAGE", "MID"],
        answer: 2
    },
    {
        question: "What tool allows you to remove duplicate rows from a dataset?",
        options: ["Data Validation", "Remove Duplicates", "Consolidate", "Text to Columns"],
        answer: 1
    },
    {
        question: "How can you freeze the top row so it's always visible when scrolling?",
        options: ["View > Freeze Panes > Freeze Top Row", "Home > Format > Freeze", "Data > Lock Row", "Insert > Freeze Row"],
        answer: 0
    },
    {
        question: "What does the PMT function calculate?",
        options: ["Payment for a loan based on constant payments and a constant interest rate", "Present Matching Time", "Prime Mortgage Total", "Personal Minimum Tax"],
        answer: 0
    },
    {
        question: "What is a Macro in Excel?",
        options: ["A large spreadsheet", "A recorded series of actions to automate repetitive tasks", "A type of chart", "A complex mathematical formula"],
        answer: 1
    },
    {
        question: "Which language is used to write macros in Excel?",
        options: ["Python", "Java", "VBA (Visual Basic for Applications)", "C++"],
        answer: 2
    },
    {
        question: "What function allows you to find a value within a row or column and return a value from another?",
        options: ["INDEX MATCH / XLOOKUP", "FINDER", "SEARCH", "LOCATE"],
        answer: 0
    },
    {
        question: "Which chart type is best for showing a trend over time?",
        options: ["Pie Chart", "Line Chart", "Bar Chart", "Scatter Plot"],
        answer: 1
    },
    {
        question: "What happens when you select cells and press 'Alt + ='?",
        options: ["It deletes the cells", "It formats them as currency", "It automatically inserts a SUM formula (AutoSum)", "It bolds the text"],
        answer: 2
    },
    {
        question: "How do you combine the contents of cells A1 and B1 into C1?",
        options: ["=A1+B1", "=A1&B1", "=A1_B1", "=A1-B1"],
        answer: 1
    },
    {
        question: "Which feature divides the screen into multiple viewing panes?",
        options: ["Split", "Divide", "Cut", "Separate"],
        answer: 0
    },
    {
        question: "What does IFERROR do?",
        options: ["Creates an error", "Returns a custom result if a formula evaluates to an error", "Highlights all errors in red", "Deletes error cells"],
        answer: 1
    },
    {
        question: "In a PivotTable, where do you place fields to create vertical groupings?",
        options: ["Values", "Columns", "Rows", "Filters"],
        answer: 2
    },
    {
        question: "What is the maximum number of rows in a modern Excel worksheet?",
        options: ["65,536", "10,000", "1,048,576", "Infinity"],
        answer: 2
    },
    {
        question: "Which function returns the current system date and time?",
        options: ["TODAY()", "NOW()", "CURRENT()", "TIME()"],
        answer: 1
    },
    {
        question: "What does Data Validation do in Excel?",
        options: ["Verifies data accuracy online", "Restricts the type of data or the values that users enter into a cell", "Formats invalid cells in red", "Translates text"],
        answer: 1
    },
    {
        question: "Which shortcut toggles absolute and relative cell references (adds/removes $)?",
        options: ["F2", "F3", "F4", "F5"],
        answer: 2
    },
    {
        question: "How can you select multiple non-adjacent cells?",
        options: ["Hold Shift and click", "Hold Ctrl and click", "Double click", "Hold Alt and click"],
        answer: 1
    },
    {
        question: "What does the TEXT function do?",
        options: ["Converts numbers to text in a specific number format", "Deletes text", "Translates text", "Extracts the first letter"],
        answer: 0
    },
    {
        question: "What is a Named Range?",
        options: ["A cell or range of cells with a custom name instead of standard coordinates", "A specific worksheet tab", "A licensed file", "A saved print layout"],
        answer: 0
    },
    {
        question: "Which function extracts a specific number of characters from the left side of a text string?",
        options: ["LEFT", "START", "BEGIN", "EXTRACT"],
        answer: 0
    },
    {
        question: "How do you quickly autofill a series down a column?",
        options: ["Double-click the fill handle at the bottom right corner of the cell", "Press Ctrl+D", "Right click and copy", "Press F8"],
        answer: 0
    },
    {
        question: "What does the COUNTBLANK function do?",
        options: ["Counts cells that contain text", "Counts empty cells in a range", "Counts cells with zeroes", "Clears the selected cells"],
        answer: 1
    },
    {
        question: "Which feature helps format a column of names like 'smith, john' into separate 'smith' and 'john' columns?",
        options: ["Text to Columns", "Data Validation", "Find and Replace", "Flash Fill"],
        answer: 0
    },
    {
        question: "What is Flash Fill?",
        options: ["A tool that automatically fills data when it senses a pattern", "A colorful cell style", "A macro recorder", "A type of PivotChart"],
        answer: 0
    },
    {
        question: "Which function calculates the number of workdays between two dates?",
        options: ["DAYS()", "WORKDAY()", "NETWORKDAYS()", "DATEDIF()"],
        answer: 2
    },
    {
        question: "How do you hide a row in Excel?",
        options: ["Set font to white", "Right-click the row number and select Hide", "Press Delete", "Drag the column width to zero"],
        answer: 1
    },
    {
        question: "What is Goal Seek used for in Excel?",
        options: ["Searching for specific text", "Finding the required input value to achieve a specific target result", "Creating random numbers", "Formatting numbers to look like goals"],
        answer: 1
    }
];
