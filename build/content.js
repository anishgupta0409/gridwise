/* Shortcuts: windows|mac|action|category|tier(1 must-know, 2 daily, 3 power) */
const SC_RAW=`Ctrl+C|⌘+C|Copy|Editing|1
Ctrl+V|⌘+V|Paste|Editing|1
Ctrl+X|⌘+X|Cut|Editing|1
Ctrl+Z|⌘+Z|Undo the last action|Editing|1
Ctrl+Y|⌘+Y|Redo / repeat the last action|Editing|1
Ctrl+S|⌘+S|Save|Files|1
Ctrl+F|⌘+F|Find|Editing|1
Ctrl+H|⌃+H|Find and Replace|Editing|1
Ctrl+A|⌘+A|Select the current data block (press again for the whole sheet)|Selecting|1
Ctrl+B|⌘+B|Bold|Formatting|1
Ctrl+I|⌘+I|Italic|Formatting|1
Ctrl+U|⌘+U|Underline|Formatting|1
F2|⌃+U|Edit the active cell|Editing|1
Enter|Return|Confirm entry and move down|Entering data|1
Tab|Tab|Confirm entry and move right|Entering data|1
Esc|Esc|Cancel the entry|Entering data|1
Alt+=|⌘+⇧+T|AutoSum the cells above|Formulas|1
Ctrl+Arrow|⌘+Arrow|Jump to the edge of the data|Navigating|1
Ctrl+Shift+Arrow|⌘+⇧+Arrow|Select to the edge of the data|Selecting|1
Shift+Arrow|⇧+Arrow|Extend the selection by one cell|Selecting|1
Ctrl+Home|⌃+Home (fn+⌃+←)|Go to cell A1|Navigating|1
Ctrl+End|⌃+End (fn+⌃+→)|Go to the last used cell|Navigating|1
F4|⌘+T|Cycle $ absolute/relative reference while editing a formula|Formulas|1
Ctrl+D|⌘+D|Fill down from the cell above|Entering data|1
Ctrl+R|⌘+R|Fill right from the cell to the left|Entering data|1
Ctrl+T|⌘+T|Turn a range into a Table|Data|1
Ctrl+Shift+L|⌘+⇧+F|Turn filters on/off|Data|1
Ctrl+1|⌘+1|Open Format Cells|Formatting|1
Ctrl+P|⌘+P|Print|Files|1
Ctrl+N|⌘+N|New workbook|Files|2
Ctrl+O|⌘+O|Open a workbook|Files|2
Ctrl+W|⌘+W|Close the workbook|Files|2
F12|⌘+⇧+S|Save As|Files|2
Ctrl+;|⌃+;|Insert today's date|Entering data|2
Ctrl+Shift+;|⌘+;|Insert the current time|Entering data|2
Ctrl+Space|⌃+Space|Select the entire column|Selecting|2
Shift+Space|⇧+Space|Select the entire row|Selecting|2
Ctrl+Page Down|⌥+→|Next worksheet|Navigating|2
Ctrl+Page Up|⌥+←|Previous worksheet|Navigating|2
Ctrl+Shift+$|⌃+⇧+$|Currency format|Formatting|2
Ctrl+Shift+%|⌃+⇧+%|Percent format|Formatting|2
Ctrl+Shift+!|⌃+⇧+!|Number format with thousands separator|Formatting|2
Ctrl+Shift+#|⌃+⇧+#|Date format|Formatting|2
Ctrl+Shift+@|⌃+⇧+@|Time format|Formatting|2
Ctrl+Shift+~|⌃+⇧+~|General format|Formatting|2
Ctrl+E|⌃+E|Flash Fill (fills a pattern from your example)|Entering data|2
Alt+Enter|⌃+⌥+Return|New line inside the same cell|Entering data|2
Ctrl+Enter|⌃+Return|Fill every selected cell with the same entry|Entering data|2
Ctrl+K|⌘+K|Insert a hyperlink|Editing|2
Ctrl+\`|⌃+\`|Show formulas instead of results|Formulas|2
Shift+F3|⇧+F3|Insert Function dialog|Formulas|2
Ctrl+Shift+A|⌃+⇧+A|Insert argument names after typing a function name|Formulas|2
Ctrl++|⌘+⇧++|Insert cells, rows or columns|Rows & columns|2
Ctrl+-|⌘+-|Delete cells, rows or columns|Rows & columns|2
Ctrl+9|⌃+9|Hide selected rows|Rows & columns|2
Ctrl+0|⌃+0|Hide selected columns|Rows & columns|2
Ctrl+Shift+(|⌃+⇧+(|Unhide rows|Rows & columns|2
Alt+H, O, I|Double-click the column border|AutoFit column width|Rows & columns|2
Alt+Down|⌥+↓|Open a drop-down or filter menu|Data|2
Ctrl+Alt+V|⌘+⌃+V|Paste Special (values, formats, transpose...)|Editing|2
Ctrl+Shift+V|⌘+⇧+V|Paste values only (Microsoft 365)|Editing|2
Ctrl+G / F5|⌃+G|Go To a cell or named range|Navigating|2
Shift+F11|⇧+F11|Insert a new worksheet|Files|2
Alt+F1|fn+⌥+F1|Insert a chart of the selected data|Charts|2
F11|fn+F11|Insert a chart on its own sheet|Charts|2
Ctrl+Shift+&|⌘+⌥+0|Add an outline border|Formatting|2
Ctrl+Shift+_|⌘+⌥+-|Remove borders|Formatting|2
Ctrl+5|⌘+⇧+X|Strikethrough|Formatting|2
Shift+F2|⇧+F2|Insert or edit a note|Editing|2
F7|fn+F7|Spell check|Editing|2
Page Down / Page Up|fn+↓ / fn+↑|Move one screen down or up|Navigating|2
Home|fn+←|Go to the start of the row|Navigating|2
Ctrl+click|⌘+click|Select cells that are not next to each other|Selecting|2
Double-click fill handle|Double-click fill handle|Copy a formula down to the end of the data|Entering data|2
F9|fn+F9|Recalculate / evaluate a selected part of a formula|Formulas|3
Ctrl+Shift+Enter|⌃+⇧+Return|Enter a legacy array formula (older Excel)|Formulas|3
Ctrl+[|⌃+[|Jump to the cells a formula uses (precedents)|Formulas|3
Ctrl+]|⌃+]|Jump to formulas that use this cell (dependents)|Formulas|3
Ctrl+'|⌃+'|Copy the formula from the cell above|Entering data|3
Ctrl+Shift+"|⌃+⇧+"|Copy the value from the cell above|Entering data|3
Ctrl+Shift+U|⌃+⇧+U|Expand or collapse the formula bar|Formulas|3
Ctrl+F3|⌘+F3|Name Manager|Formulas|3
Ctrl+Shift+F3|⌘+⇧+F3|Create names from row/column labels|Formulas|3
F3|fn+F3|Paste a named range into a formula|Formulas|3
Ctrl+Alt+F9|⌃+⌥+F9|Force full recalculation of every formula|Formulas|3
Ctrl+.|⌃+.|Jump between corners of a selection|Selecting|3
Ctrl+Shift+End|⌘+⇧+fn+→|Select to the last used cell|Selecting|3
F8|fn+F8|Extend-selection mode on/off|Selecting|3
Shift+F8|⇧+F8|Add another range to the selection|Selecting|3
Alt+Shift+→|⌘+⇧+K|Group rows or columns|Rows & columns|3
Alt+Shift+←|⌘+⇧+J|Ungroup rows or columns|Rows & columns|3
Ctrl+8|⌃+8|Show/hide outline symbols|Rows & columns|3
Ctrl+Q|(Windows only)|Quick Analysis (instant charts, totals, formats)|Data|3
Alt+A, S, S|Data > Sort|Custom Sort dialog|Data|3
Alt+A, V, V|Data > Data Validation|Data Validation (drop-down lists)|Data|3
Alt+H, L|Home > Conditional Formatting|Conditional Formatting menu|Formatting|3
Alt+N, V|Insert > PivotTable|Insert a PivotTable|Data|3
Ctrl+Alt+F5|Data > Refresh All|Refresh all data connections and PivotTables|Data|3
Alt+W, F, F|View > Freeze Panes|Freeze panes|Navigating|3
Ctrl+F1|⌘+⌥+R|Show/hide the ribbon|Navigating|3
Alt|(Windows only)|Show ribbon KeyTips letters|Navigating|3
Alt+F8|⌥+F8|Macros dialog|Automation|3
Alt+F11|⌥+F11|Open the VBA editor|Automation|3`;
/* Learning path */
const LEVELS=[['beginner','Beginner','You have never opened Excel, or only typed a few numbers.'],['intermediate','Intermediate','You can enter data and want Excel to do real work.'],['advanced','Advanced','You want reports, lookups and analysis like an analyst.'],['pro','Pro','Automation, modeling and the tools that make people say "how did you do that?"']];
const LESSONS=[
['beginner','What Excel actually is',`<p>Excel is a <b>grid calculator</b>. Every box is a <b>cell</b>, named by its column letter and row number: the cell in column B, row 3 is <code>B3</code>. A file is a <b>workbook</b>; each tab at the bottom is a <b>worksheet</b>.</p><p>People use it for budgets, grade books, sales reports, schedules, inventory, financial models and almost any list of information. The magic is that cells can hold <b>formulas</b> that recalculate instantly when the data changes.</p>`,'Click any cell on the practice sheet and read its address in the Name Box (left of the formula bar).'],
['beginner','Find your way around the screen',`<ul><li><b>Ribbon</b>: the tabs across the top (Home, Insert, Formulas, Data, View). Home has 80% of what you need.</li><li><b>Name Box</b>: shows the selected cell's address. Type an address there and press Enter to jump to it.</li><li><b>Formula bar</b> (fx): shows what is really inside the cell. The cell shows the result; the bar shows the formula.</li><li><b>Grid</b>: columns A, B, C... and rows 1, 2, 3...</li><li><b>Sheet tabs</b>: bottom left. Right-click to rename, color, move or copy.</li><li><b>Status bar</b>: bottom right. Select numbers and it shows their Sum, Average and Count with no formula needed.</li></ul>`,'Select G2 on the practice sheet: the cell shows a number but the bar shows =D2*E2.'],
['beginner','Cells, ranges, rows and columns',`<p>A <b>range</b> is a rectangle of cells written as <code>top-left:bottom-right</code>. <code>D2:D9</code> is eight cells in column D. <code>A1:G9</code> is the whole table.</p><p>Select a range by dragging, or hold <kbd>Shift</kbd> and use the arrow keys. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd> selects to the end of the data in one move.</p>`,'On the practice sheet, type =COUNTA(A1:G9) in H2 to count every filled cell.'],
['beginner','Entering and editing data',`<p>Click a cell and type. <kbd>Enter</kbd> moves down, <kbd>Tab</kbd> moves right, <kbd>Esc</kbd> cancels. To change part of a cell press <kbd>F2</kbd> (Mac: <kbd>⌃U</kbd>) or double-click it; typing straight away replaces everything.</p><p>Excel guesses the type: <b>numbers</b> align right, <b>text</b> aligns left, <b>dates</b> are stored as numbers (1/1/1900 = 1). If a number aligns left, it is stored as text and will not add up.</p>`,'Type 100 in H10 and some text in H11 and see which way each aligns.'],
['beginner','Your first formula',`<p>Every formula starts with <code>=</code>. Excel follows math order: brackets, then <code>^</code> powers, then <code>*</code> <code>/</code>, then <code>+</code> <code>-</code>. <code>=2+3*4</code> is 14; <code>=(2+3)*4</code> is 20.</p><p>Use cell references instead of typing numbers: <code>=D2*E2</code> updates automatically when D2 or E2 change. <code>&</code> joins text: <code>=A2&" in "&B2</code>.</p>`,'Change D2 from 12 to 20 and watch G2 and every total update.'],
['beginner','Functions: SUM, AVERAGE, MIN, MAX, COUNT',`<p>A <b>function</b> is a named formula: <code>=SUM(D2:D9)</code>. The parts in brackets are <b>arguments</b>, separated by commas. Start typing <code>=SU</code> and Excel shows a list; press <kbd>Tab</kbd> to accept.</p><p>The fastest total in Excel: select the cell under a column of numbers and press <kbd>Alt</kbd>+<kbd>=</kbd> (Mac <kbd>⌘⇧T</kbd>).</p>`,'Try =SUM(D2:D9), =AVERAGE(E2:E9), =MAX(G2:G9) on the practice sheet.'],
['beginner','AutoFill, Fill Down and Flash Fill',`<p>The small square at the bottom-right of a selection is the <b>fill handle</b>. Drag it to copy a formula or continue a pattern (Mon, Tue...; 1, 2, 3; Jan, Feb...). <b>Double-click</b> it to fill to the bottom of your data.</p><p><b>Flash Fill</b> (<kbd>Ctrl</kbd>+<kbd>E</kbd>): type one example of what you want (say, a first name pulled from a full name) and Excel fills the rest by spotting the pattern.</p>`,null],
['beginner','Formatting basics',`<p>Formatting changes how a value <i>looks</i>, never the value itself. <kbd>Ctrl</kbd>+<kbd>1</kbd> opens every option. Most-used: Currency ($), Percent (%), Comma, Date, decimal places (Increase/Decrease Decimal buttons), Bold, borders, fill color, Wrap Text and Merge & Center (use "Center Across Selection" instead to avoid problems).</p><p><b>######</b> in a cell just means the column is too narrow: double-click the column border.</p>`,null],
['beginner','Saving, file types and AutoSave',`<p><b>.xlsx</b> is the normal workbook. <b>.xlsm</b> holds macros. <b>.csv</b> is plain data with no formatting, formulas or extra sheets. Files on OneDrive/SharePoint can use <b>AutoSave</b> and let several people edit at once. Use <b>File > Info > Version History</b> to get an old version back.</p>`,null],
['intermediate','Relative vs absolute references ($)',`<p>When you copy <code>=D2*E2</code> down, it becomes <code>=D3*E3</code>: references are <b>relative</b>. Sometimes one cell must stay fixed, like a tax rate in <code>J1</code>. Write it as <code>$J$1</code> (<b>absolute</b>). Press <kbd>F4</kbd> while editing to cycle: <code>$J$1</code> → <code>J$1</code> → <code>$J1</code> → <code>J1</code>.</p><p><code>$J1</code> locks the column only; <code>J$1</code> locks the row only. These mixed references build multiplication tables and grids.</p>`,'Put 0.07 in J1, then in H2 type =G2*$J$1. That is sales tax on row 2.'],
['intermediate','IF and logical tests',`<p><code>=IF(test, if_true, if_false)</code>. Tests use <code>= &lt;&gt; &gt; &lt; &gt;= &lt;=</code>. Text in a formula goes in "quotes".</p><p>Combine tests with <code>AND()</code> (all true) and <code>OR()</code> (any true). For several outcomes use <code>IFS</code> instead of IFs nested inside IFs.</p>`,'=IF(D2>=20,"Big","Small")'],
['intermediate','Counting and totaling with conditions',`<p><code>COUNTIF</code>, <code>SUMIF</code>, <code>AVERAGEIF</code> answer "how many / how much where...". Criteria can be text (<code>"East"</code>), comparisons in quotes (<code>"&gt;15"</code>), wildcards (<code>"Lap*"</code>) or a cell (<code>"&gt;"&amp;J1</code>).</p><p>The <b>S</b> versions (SUMIFS, COUNTIFS) take as many conditions as you like.</p>`,'=SUMIF(B2:B9,"East",G2:G9)'],
['intermediate','Lookups: XLOOKUP and VLOOKUP',`<p>A lookup finds a row and brings back a value from it, like looking up a price by product code. <code>=XLOOKUP(what, where, return)</code> is the modern version. <code>VLOOKUP(what, table, column#, FALSE)</code> is the older one; never forget the FALSE.</p><p>#N/A means "not found": check spelling and extra spaces (TRIM).</p>`,'=XLOOKUP("Priya",A2:A9,C2:C9)'],
['intermediate','Sorting and filtering',`<p>Click inside your data and press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> for filter arrows. Filter by values, colors, text that contains, top 10 and more. Data > Sort sorts by several columns at once (Region, then Revenue largest first).</p><p>Always select the whole table (or use a Table) before sorting so rows stay together.</p>`,null],
['intermediate','Excel Tables (Ctrl+T)',`<p>A Table turns a plain range into a smart list: banded rows, filters, auto-expanding formulas and named columns. Formulas read like <code>=SUM(Sales[Revenue])</code>. Add a row underneath and every formula, chart and PivotTable that uses the table includes it.</p><p>Tables are the single biggest habit that separates tidy workbooks from messy ones.</p>`,null],
['intermediate','Conditional formatting',`<p>Home > Conditional Formatting colors cells by rule: highlight values over a target, duplicates, top 10, data bars, color scales, icon sets. Use "Use a formula" for full control, for example <code>=$D2&gt;40</code> colors the whole row.</p>`,null],
['intermediate','Charts',`<p>Select data and press <kbd>Alt</kbd>+<kbd>F1</kbd>. Pick the chart for the question: <b>column/bar</b> to compare categories, <b>line</b> for change over time, <b>pie</b> only for a few parts of a whole, <b>scatter</b> for relationships, <b>combo</b> for two scales. Add titles that say the finding ("West leads in keyboards").</p>`,null],
['intermediate','Text and date functions',`<p>Clean text: <code>TRIM</code>, <code>PROPER</code>, <code>UPPER</code>, <code>LOWER</code>, <code>SUBSTITUTE</code>. Cut text: <code>LEFT</code>, <code>RIGHT</code>, <code>MID</code>, <code>TEXTBEFORE</code>, <code>TEXTAFTER</code>. Dates are numbers, so <code>=F9-F2</code> is days between. Useful: <code>TODAY</code>, <code>YEAR</code>, <code>MONTH</code>, <code>EOMONTH</code>, <code>NETWORKDAYS</code>, <code>TEXT</code>.</p>`,'=PROPER(TRIM(A12))'],
['intermediate','Freeze panes, views and printing',`<p>View > Freeze Panes keeps headers visible while scrolling. For printing use Page Layout: set Print Area, Orientation, "Fit all columns on one page" and Print Titles (repeat header rows on every page). Check with <kbd>Ctrl</kbd>+<kbd>P</kbd> preview first.</p>`,null],
['advanced','INDEX/MATCH and two-way lookups',`<p><code>=INDEX(return_range, MATCH(value, lookup_range, 0))</code> works in every Excel version and can look left. Two-way lookup: <code>=INDEX(table, MATCH(row_item, row_labels, 0), MATCH(col_item, col_labels, 0))</code>.</p><p>XLOOKUP can do the same by nesting: <code>=XLOOKUP(r, rows, XLOOKUP(c, headers, table))</code>.</p>`,'=INDEX(A2:A9,MATCH(MAX(G2:G9),G2:G9,0))'],
['advanced','PivotTables',`<p>Insert > PivotTable summarizes thousands of rows in seconds by dragging fields: Rows (Region), Columns (Product), Values (Sum of Revenue), Filters (Year). Right-click a date to Group by month/quarter. Add Slicers for clickable filters. Refresh (<kbd>Alt</kbd>+<kbd>F5</kbd>) after the data changes.</p><p>Rule: build Pivots from a Table so new rows are picked up automatically.</p>`,null],
['advanced','Dynamic arrays and spilling',`<p>In Microsoft 365 one formula can return many results that <b>spill</b> into neighboring cells: <code>UNIQUE</code>, <code>SORT</code>, <code>FILTER</code>, <code>SEQUENCE</code>, <code>TEXTSPLIT</code>. Refer to a whole spill with <code>#</code>, e.g. <code>=COUNTA(H2#)</code>. If something blocks the spill area you get <b>#SPILL!</b>.</p>`,'=SORT(UNIQUE(C2:C9))'],
['advanced','Data validation and drop-down lists',`<p>Data > Data Validation restricts what people can type: a list (drop-down), whole numbers between limits, dates, or a custom formula. Add an input message and an error alert. Drop-downs are how you stop typos like "Est" instead of "East".</p>`,null],
['advanced','Named ranges',`<p>Select a cell or range, type a name in the Name Box (e.g. <code>TaxRate</code>), press Enter. Now <code>=G2*TaxRate</code> reads like English and never needs a $. Manage them with <kbd>Ctrl</kbd>+<kbd>F3</kbd>.</p>`,null],
['advanced','Errors and how to fix them',`<ul><li><b>#DIV/0!</b> dividing by zero or a blank. Wrap with IF or IFERROR.</li><li><b>#N/A</b> a lookup found nothing. Check spelling, spaces, number-vs-text.</li><li><b>#NAME?</b> misspelled function or missing quotes around text.</li><li><b>#REF!</b> a referenced cell was deleted.</li><li><b>#VALUE!</b> wrong type, like text in math.</li><li><b>#SPILL!</b> something is in the way of a spilling result.</li><li><b>#NUM!</b> impossible math, like SQRT(-1).</li><li><b>#CALC!</b> e.g. FILTER returned nothing.</li><li><b>#NULL!</b> a space instead of a comma or colon between ranges.</li><li><b>####</b> column too narrow (or a negative date).</li></ul><p>Formulas > Evaluate Formula steps through a formula; <kbd>F9</kbd> on a selected piece shows its value.</p>`,'=IFERROR(1/0,"Can\'t divide by zero")'],
['advanced','Protecting and sharing work',`<p>Review > Protect Sheet locks formulas while leaving input cells (unlocked via Format Cells > Protection) editable. Protect Workbook stops sheets being deleted. Use comments (@mention people) for review, and Share for co-authoring.</p>`,null],
['pro','LET and LAMBDA: write your own functions',`<p><code>LET</code> names intermediate results: <code>=LET(rev,D2*E2,tax,rev*0.07,rev+tax)</code>. <code>LAMBDA</code> turns a formula into your own function: define <code>=LAMBDA(price,qty,price*qty*1.07)</code> in Name Manager as <code>TOTAL</code>, then use <code>=TOTAL(E2,D2)</code> anywhere. With <code>MAP</code>, <code>REDUCE</code>, <code>SCAN</code>, <code>BYROW</code> you can process whole arrays.</p>`,'=LET(rev,D2*E2,tax,rev*0.07,rev+tax)'],
['pro','GROUPBY, PIVOTBY and array building',`<p><code>=GROUPBY(B2:B9,G2:G9,SUM)</code> builds a live summary by region with one formula. <code>PIVOTBY</code> adds column groups. <code>VSTACK</code>/<code>HSTACK</code> combine ranges; <code>TAKE</code>, <code>DROP</code>, <code>CHOOSECOLS</code> shape them. These replace many PivotTables in dashboards.</p>`,'=TAKE(SORTBY(A2:A9,G2:G9,-1),3)'],
['pro','New in 2026: lists in cells, FLATTEN, HAS and IMPORTCSV',`<p><b>Lists in cells</b> (Beta Channel, Sept 2026) let one cell hold several values. Press <kbd>Ctrl</kbd>+<kbd>J</kbd> or use Insert &gt; List, or wrap a spilling formula in extra braces so it stays in one cell: <code>={{"AI","Excel"}}</code> keeps both items in a single cell while <code>={"AI","Excel"}</code> spills.</p><ul><li><code>HAS(list, value)</code>: is this exact item in the list?</li><li><code>HASANY</code> / <code>HASALL</code>: are any / all of these items in it?</li><li><code>FLATTEN(range, "")</code>: expands lists back into rows so SORT, UNIQUE and GROUPBY can use every item.</li><li><code>IMPORTCSV("file.csv")</code> / <code>IMPORTTEXT</code> (Insider): load a text file as a refreshable dynamic array. On the practice sheet, use the <b>Load CSV/TXT</b> button.</li></ul><p>Note: the <code>COPILOT()</code> worksheet function was retired on September 14, 2026; AI help in Excel now lives in the Copilot pane.</p>`,'=FLATTEN({{"AI","Excel"};{"Python"}},"")'],
['pro','Power Query: clean data automatically',`<p>Data > Get Data imports from files, folders, databases and the web, then records every cleaning step (remove columns, split, unpivot, merge, change types). Next month click <b>Refresh</b> and all the steps run again. Combine every file in a folder in one go. It is the end of copy-paste reporting.</p>`,null],
['pro','Power Pivot and the Data Model',`<p>Load several tables into the Data Model, create relationships (Sales to Products by ID) and write <b>DAX</b> measures such as <code>Total Sales := SUM(Sales[Revenue])</code>. PivotTables can then analyze millions of rows across related tables.</p>`,null],
['pro','What-If analysis: Goal Seek, Data Tables, Scenarios, Solver',`<ul><li><b>Goal Seek</b>: "what interest rate gives a $450 payment?"</li><li><b>Data Table</b>: see a result for every combination of two inputs (rate × years).</li><li><b>Scenario Manager</b>: save best/base/worst case inputs and compare.</li><li><b>Solver</b> (add-in): optimize with constraints, e.g. maximize profit given limited hours.</li></ul>`,null],
['pro','Macros, VBA and Office Scripts',`<p>Record a Macro (View > Macros) to repeat clicks; edit it in VBA with <kbd>Alt</kbd>+<kbd>F11</kbd>. Save as .xlsm. In Excel for the web, <b>Office Scripts</b> (Automate tab) do the same in TypeScript and connect to Power Automate. Python in Excel (<code>=PY</code>) adds pandas and charts for analysis.</p>`,null],
['pro','Building dashboards',`<p>A dashboard is one screen that answers one question. Recipe: clean data in a Table → summaries with SUMIFS/GROUPBY or PivotTables → charts → slicers/drop-downs for filters → key numbers at the top. Keep inputs, calculations and outputs on separate sheets.</p>`,null],
['pro','Modeling best practices',`<ul><li>One input, one place: never type the same assumption twice.</li><li>Color code: blue font = typed inputs, black = formulas.</li><li>No hard-coded numbers inside formulas; reference an assumptions cell.</li><li>Formulas consistent across a row so they can be filled.</li><li>Build checks (totals that should equal zero) and flag them.</li><li>Document with a cover sheet and clear labels.</li></ul><p>This is exactly how finance and banking models are built.</p>`,null]];
const SCEN=[
['Monthly personal budget','You get paid and want to see where money goes and how much is left.',[['List income and expenses in a Table (Ctrl+T) with columns Date, Category, Amount.','Ctrl+T'],['Total spending per category.','=SUMIF(Budget[Category],"Food",Budget[Amount])'],['Money left this month.','=Income-SUM(Budget[Amount])'],['Percent of income spent.','=SUM(Budget[Amount])/Income  then Ctrl+Shift+%'],['Highlight categories over plan with Conditional Formatting.','=C2>D2']]],
['Teacher gradebook','Turn scores into averages, letter grades and class rank.',[['Average each student.','=AVERAGE(B2:F2)'],['Weighted grade (tests 60%, homework 40%).','=SUMPRODUCT(B2:C2,$B$1:$C$1)'],['Letter grade.','=IFS(G2>=90,"A",G2>=80,"B",G2>=70,"C",G2>=60,"D",TRUE,"F")'],['Class rank.','=RANK.EQ(G2,$G$2:$G$30)'],['How many A grades.','=COUNTIF(H2:H30,"A")']]],
['Weekly sales report','Your manager asks: sales by region, best rep, and the top 3 orders.',[['Revenue per row.','=D2*E2'],['Sales by region.','=SUMIFS(G:G,B:B,"West")'],['Best rep.','=XLOOKUP(MAX(G2:G9),G2:G9,A2:A9)'],['Top 3 orders.','=TAKE(SORT(G2:G9,1,-1),3)'],['Summarize with a PivotTable and a column chart.','Alt+N, V then Alt+F1']]],
['Cleaning a messy contact list','An export has "  jOHN   smith ", phone numbers with dashes and duplicates.',[['Fix spacing and capitals.','=PROPER(TRIM(A2))'],['Strip dashes from phones.','=SUBSTITUTE(B2,"-","")'],['Split first and last name.','=TEXTBEFORE(C2," ")   /   =TEXTAFTER(C2," ")'],['Flag duplicates.','=COUNTIF($C$2:$C$500,C2)>1'],['Paste the clean results as values.','Ctrl+Shift+V or Ctrl+Alt+V, V']]],
['Inventory reorder alerts','Know what to reorder before you run out.',[['Stock after sales.','=OnHand-Sold'],['Reorder flag.','=IF(D2<=E2,"REORDER","OK")'],['Count items to reorder.','=COUNTIF(F:F,"REORDER")'],['Units to order (boxes of 12, round up).','=ROUNDUP((Target-D2)/12,0)*12'],['Color low stock red with Conditional Formatting.','Alt+H, L']]],
['Timesheet and pay','Calculate hours, overtime and pay from clock-in/out times.',[['Hours worked (times are fractions of a day).','=(C2-B2)*24'],['Overnight shift fix.','=MOD(C2-B2,1)*24'],['Overtime over 40 hours.','=MAX(0,SUM(D2:D8)-40)'],['Total pay with 1.5x overtime.','=MIN(40,TotalHrs)*Rate+Overtime*Rate*1.5'],['Rounded to the nearest quarter hour.','=MROUND(D2,0.25)']]],
['Car or student loan planning','Compare monthly payments and total interest.',[['Monthly payment.','=PMT(6%/12,60,-25000)'],['Total paid.','=Payment*60'],['Total interest.','=Payment*60-25000'],['Interest in month 1.','=IPMT(6%/12,1,60,-25000)'],['Payment for every rate and term: Data > What-If > Data Table.','What-If Analysis']]],
['Project deadlines','Track due dates in business days and see what is late.',[['Due date 10 workdays after start.','=WORKDAY(B2,10,Holidays)'],['Days left.','=C2-TODAY()'],['Status.','=IF(D2="Done","Done",IF(C2<TODAY(),"LATE","On track"))'],['Business days in the project.','=NETWORKDAYS(B2,C2,Holidays)'],['Gantt-style bar with Conditional Formatting.','=AND(F$1>=$B2,F$1<=$C2)']]],
['Matching two lists','HR sends one list, payroll another. Who is missing?',[['Bring salary from the other list.','=XLOOKUP(A2,Payroll!A:A,Payroll!C:C,"Missing")'],['Is this person in the other list?','=ISNUMBER(MATCH(A2,Payroll!A:A,0))'],['List everyone missing.','=FILTER(A2:A200,COUNTIF(Payroll!A:A,A2:A200)=0)'],['Fix mismatches caused by spaces.','=TRIM(A2)']]],
['Investment decision (finance)','Should the company buy a $10,000 machine that saves cash for 3 years?',[['Cash flows in a row: -10000, 3000, 4200, 6800.','Type the values'],['Net present value at 8%.','=NPV(8%,C2:E2)+B2'],['Internal rate of return.','=IRR(B2:E2)'],['Accept if NPV > 0.','=IF(F2>0,"Invest","Pass")'],['Test sensitivity with a Data Table of discount rates.','What-If Analysis']]]];
/* Game banks */
const QUIZ=[
['Add up a column of expenses','SUM'],['Find the price of product code P-104 in a price list','XLOOKUP'],['Count how many students scored above 90','COUNTIF'],['Total sales for the East region in March','SUMIFS'],['Show "Pass" if a score is 65 or higher, otherwise "Fail"','IF'],['Remove extra spaces from imported names','TRIM'],['Last day of the month for an invoice date','EOMONTH'],['Monthly payment on a car loan','PMT'],['List each customer only once','UNIQUE'],['Show only rows where status is "Open"','FILTER'],['Replace a #N/A with "Not found"','IFNA'],['Count non-empty cells in a sign-up list','COUNTA'],['Join first name and last name with a space','CONCAT'],['Working days between two dates','NETWORKDAYS'],['Rank a salesperson against the team','RANK.EQ'],['Second-highest score in a class','LARGE'],['Round a price to 2 decimals','ROUND'],['Position of "Chen" in a list of names','MATCH'],['Turn a date into "Monday"','TEXT'],['Total revenue = units x price for every row, in one formula','SUMPRODUCT'],['Average score for one class only','AVERAGEIF'],['Years between hire date and today','DATEDIF'],['Totals that ignore filtered-out rows','SUBTOTAL'],['Name parts of a long formula to reuse them','LET'],['Generate the numbers 1 to 100','SEQUENCE'],['Capitalize each word of a name','PROPER'],['First 3 characters of a code','LEFT'],['Return the largest value for one region','MAXIFS'],['Swap "Inc." for "Incorporated" in every company name','SUBSTITUTE'],['Value of $1,000/year invested for 20 years at 7%','FV']];
const ERRQ=[
['=B2/C2 where C2 is empty','#DIV/0!',['Wrap it: =IF(C2=0,"",B2/C2)','Make the column wider','Add a $ sign','Use COUNT instead'],0],
['=VLOOKUP("Zoe",A2:E9,2,FALSE)','#N/A',['The value "Zoe" is not in the first column; check spelling/spaces or use IFNA','The table is too narrow','FALSE should be TRUE','Excel needs to be restarted'],0],
['=SUMM(D2:D9)','#NAME?',['The function name is misspelled: SUM','The range is wrong','The numbers are text','The column is too narrow'],0],
['=A2+B2 after column B was deleted','#REF!',['The formula points to a cell that no longer exists; rebuild the reference','There is text in A2','The sheet is protected','Press F9 to recalculate'],0],
['="Total: "+D2','#VALUE!',['Use & to join text: ="Total: "&D2','Use a $ sign','Add brackets','Change the font'],0],
['=UNIQUE(B2:B9) entered in H2, but H3 has a value','#SPILL!',['Clear the cells below so the results can spill','Add IFERROR','Change UNIQUE to SORT','Turn on Wrap Text'],0],
['A date shows ######','####',['The column is too narrow (or the date is negative); widen it','The formula is broken','The cell is locked','The date is text'],0],
['=SQRT(-16)','#NUM!',['Impossible math: square root of a negative number','Missing quotes','Wrong range','Circular reference'],0],
['=SUM(D2:D5 E2:E5)','#NULL!',['A space between ranges means "intersection"; use a comma','The function is misspelled','D5 is empty','Column too narrow'],0],
['=FILTER(A2:A9,D2:D9>1000)','#CALC!',['No rows matched; add the third argument: =FILTER(A2:A9,D2:D9>1000,"None")','FILTER does not exist','The range must be sorted first','Use VLOOKUP'],0]];
const LAB=[
['Total units sold (column D).','=SUM(D2:D9)','Use SUM on D2:D9.'],
['Average price (column E).','=AVERAGE(E2:E9)','AVERAGE over E2:E9.'],
['How many orders were for a Laptop?','=COUNTIF(C2:C9,"Laptop")','COUNTIF(range, "Laptop").'],
['Total revenue (column G) for the East region.','=SUMIF(B2:B9,"East",G2:G9)','SUMIF(criteria range, "East", sum range).'],
['Units Jordan sold of Keyboard.','=SUMIFS(D2:D9,A2:A9,"Jordan",C2:C9,"Keyboard")','SUMIFS puts the sum range first, then pairs of range/criteria.'],
['Which product did Priya sell first? Look it up by name.','=XLOOKUP("Priya",A2:A9,C2:C9)','XLOOKUP("Priya", names, products).'],
['The single biggest revenue.','=MAX(G2:G9)','MAX of column G.'],
['Row 2: show "Big" if units are 20 or more, otherwise "Small".','=IF(D2>=20,"Big","Small")','IF(D2>=20, "Big", "Small").'],
['Clean the messy name in A12 so it reads "Dana White".','=PROPER(TRIM(A12))','TRIM the spaces, then PROPER the capitals.'],
['How many West orders had more than 15 units?','=COUNTIFS(B2:B9,"West",D2:D9,">15")','COUNTIFS with two conditions; put ">15" in quotes.'],
['Month number of the last order date (F9).','=MONTH(F9)','MONTH(date).'],
['Second-highest revenue.','=LARGE(G2:G9,2)','LARGE(range, 2).'],
['Total revenue without using column G.','=SUMPRODUCT(D2:D9,E2:E9)','SUMPRODUCT multiplies units by price row by row and adds.'],
['A sorted list of each product once.','=SORT(UNIQUE(C2:C9))','UNIQUE inside SORT.'],
['Monthly payment on a $25,000 loan at 6% a year for 5 years.','=PMT(6%/12,60,-25000)','PMT(yearly rate/12, years*12, -loan).'],
['Name of the rep with the biggest revenue.','=INDEX(A2:A9,MATCH(MAX(G2:G9),G2:G9,0))','XLOOKUP(MAX(G2:G9), G2:G9, A2:A9) or INDEX/MATCH.']];

const GLOSS=[['Spreadsheet','A file made of a grid of boxes for storing and calculating data. Excel is the most popular spreadsheet program.'],['Workbook','One Excel file. It can hold several worksheets.'],['Worksheet (sheet)','One grid inside a workbook. The tabs at the bottom of Excel switch between sheets.'],['Column','A vertical line of cells, named with letters: A, B, C... after Z comes AA.'],['Row','A horizontal line of cells, numbered 1, 2, 3...'],['Cell','One box in the grid, where a column and a row meet.'],['Cell address (reference)','The name of a cell: its column letter then row number, like <b>B3</b>.'],['Active cell','The cell that is selected right now, shown with a thick border.'],['Range','A rectangle of cells written as first:last, like <b>A1:C5</b>.'],['Name Box','The small box at the top left that shows the address of the active cell. You can type an address there to jump to it.'],['Formula bar','The long box at the top (marked fx) that shows what is really inside the active cell.'],['Ribbon','The toolbar across the top of Excel, with tabs like Home, Insert, Formulas and Data.'],['Value','What a cell holds: a number, some text, a date or TRUE/FALSE.'],['Formula','An instruction that starts with <b>=</b> and calculates something, like <b>=B2+B3</b>.'],['Function','A ready-made formula with a name, like SUM or AVERAGE. You give it inputs in brackets.'],['Argument','An input you give a function, inside the brackets and separated by commas. In <b>=ROUND(3.14159,2)</b> the arguments are 3.14159 and 2.'],['Operator','A symbol in a formula: + - * / for math, & to join text, = and > to compare.'],['Relative reference','A normal reference like A1. When you copy the formula, it moves along with it.'],['Absolute reference','A reference with $ signs, like <b>$A$1</b>. It stays fixed when you copy the formula. Press F4 to add the $.'],['AutoFill / fill handle','The small square at the bottom-right of a selection. Drag or double-click it to copy a formula or continue a pattern.'],['Format','How a value looks (currency, percent, date, bold, colors). It never changes the value itself.'],['Sort','Put rows in order, like A to Z or largest to smallest.'],['Filter','Hide rows that do not match what you want to see.'],['Table','A range turned into a smart list with Ctrl+T. It grows automatically and has named columns.'],['Chart','A picture of your numbers: column, line, pie and more.'],['Error value','A code Excel shows when a formula cannot work, like #DIV/0! or #N/A. Each one tells you what went wrong.'],['Lookup','Finding a value in a table and bringing back related information, like a price for a product. XLOOKUP and VLOOKUP do this.'],['Conditional formatting','Coloring cells automatically by a rule, like making values over 100 red.'],['Data validation','Rules for what can be typed in a cell, including drop-down lists.'],['PivotTable','A tool that summarizes thousands of rows by dragging fields, like total sales by region.'],['Dynamic array / spill','A formula that returns many results at once. They "spill" into the cells below and to the right.'],['Named range','A name you give to a cell or range, like TaxRate, so formulas are easier to read.'],['Macro / VBA','A recorded or written program that repeats steps for you automatically.'],['Power Query','A tool that imports and cleans data and can repeat the cleaning with one click.'],['Shortcut','A key combination that does something faster than the mouse, like Ctrl+C to copy.'],['Practice sheet','The working spreadsheet on this site where you can try formulas safely.'],['XP','Experience points you earn on this site by finishing lessons and getting game answers right.']];
