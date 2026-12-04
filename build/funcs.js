/* NAME|category|what it does.  Order = usage rank.  "#n" lines start a tier. */
const CATS={M:'Math',S:'Statistics',L:'Lookup & reference',T:'Text',D:'Date & time',F:'Financial',G:'Logical',I:'Information',A:'Dynamic arrays',E:'Engineering',B:'Database',C:'Cube',W:'Web & data',X:'Compatibility (old)',Z:'Hidden & Excel 4.0 macro'};
const TIERS={1:['Essential','Everyone uses these every week. Learn them first.'],2:['Core','Used in most office, finance and school jobs.'],3:['Power user','Modern dynamic arrays, analysis, finance and cleanup tools.'],4:['Specialist','Statistics, finance, math and database work in specific fields.'],5:['Rare & legacy','Engineering, cube/OLAP and old compatibility versions kept for old files.'],6:['Hidden & macro','Undocumented functions and Excel 4.0 macro functions that are not in the official list but still work.']};
const FUNCS_RAW=`#1
SUM|M|Adds numbers, cells or whole ranges
AVERAGE|S|Arithmetic mean (the normal average)
IF|G|Returns one value if a test is TRUE and another if FALSE
COUNT|S|Counts cells that contain numbers
COUNTA|S|Counts cells that are not empty
MAX|S|Largest number in a set
MIN|S|Smallest number in a set
XLOOKUP|L|Finds a value and returns the matching item from another column or row
VLOOKUP|L|Looks down the first column of a table and returns a value from a column to the right
SUMIF|M|Adds cells that meet one condition
COUNTIF|S|Counts cells that meet one condition
IFERROR|G|Shows your own value instead of any error
ROUND|M|Rounds a number to a set number of digits
SUMIFS|M|Adds cells that meet several conditions
COUNTIFS|S|Counts rows that meet several conditions
CONCAT|T|Joins text from cells and ranges into one
TODAY|D|Today's date, updated every time the file recalculates
AND|G|TRUE only when every test is TRUE
OR|G|TRUE when at least one test is TRUE
INDEX|L|Returns the item at a given row and column of a range
MATCH|L|Returns the position of a value inside a range
TRIM|T|Removes extra spaces, leaving single spaces between words
LEFT|T|Takes characters from the start of text
RIGHT|T|Takes characters from the end of text
LEN|T|Counts the characters in text
TEXT|T|Turns a number or date into text with a format you choose
NOW|D|Current date and time
UPPER|T|Converts text to UPPERCASE
LOWER|T|Converts text to lowercase
PROPER|T|Capitalizes The First Letter Of Each Word
#2
AVERAGEIF|S|Average of cells that meet one condition
AVERAGEIFS|S|Average of cells that meet several conditions
IFS|G|Checks several conditions in order and returns the first match
MID|T|Takes characters from the middle of text
FIND|T|Position of text inside text (case-sensitive)
SEARCH|T|Position of text inside text (not case-sensitive, allows wildcards)
SUBSTITUTE|T|Swaps old text for new text
TEXTJOIN|T|Joins many values with a separator, optionally skipping blanks
CONCATENATE|T|Older way to join text (CONCAT replaces it)
DATE|D|Builds a date from year, month and day
YEAR|D|Year part of a date
MONTH|D|Month number (1-12) of a date
DAY|D|Day of the month (1-31) of a date
WEEKDAY|D|Day of the week as a number
EOMONTH|D|Last day of the month, months before or after a date
EDATE|D|Same day a number of months before or after a date
DATEDIF|D|Full days, months or years between two dates (hidden function)
NETWORKDAYS|D|Working days between two dates, skipping weekends and holidays
WORKDAY|D|Date that is a number of working days away
ROUNDUP|M|Rounds away from zero
ROUNDDOWN|M|Rounds toward zero
INT|M|Rounds down to the nearest whole number
ABS|M|Removes the minus sign
MOD|M|Remainder after division
UNIQUE|A|Lists each distinct value once (spills)
FILTER|A|Returns only the rows that meet your conditions (spills)
SORT|A|Sorts a range by a column (spills)
SORTBY|A|Sorts a range by another range (spills)
SUMPRODUCT|M|Multiplies ranges item by item and adds the results
MEDIAN|S|Middle value of a set
LARGE|S|The k-th largest value (2nd biggest, 3rd biggest...)
SMALL|S|The k-th smallest value
RANK.EQ|S|Rank of a number in a list (1 = top)
COUNTBLANK|S|Counts empty cells
ISBLANK|I|TRUE if a cell is empty
NOT|G|Flips TRUE to FALSE and FALSE to TRUE
IFNA|G|Replaces only #N/A errors (great with lookups)
HLOOKUP|L|Like VLOOKUP, but searches across the top row
XMATCH|L|Modern MATCH with exact match by default and reverse search
MAXIFS|S|Largest value that meets conditions
MINIFS|S|Smallest value that meets conditions
SWITCH|G|Compares one value to a list of cases and returns the match
VALUE|T|Converts text that looks like a number into a real number
PMT|F|Payment per period on a loan or lease
SUBTOTAL|M|Sum, count, average etc. that ignores rows hidden by filters
ISNUMBER|I|TRUE if the value is a number (often wrapped around SEARCH)
CHOOSE|L|Picks the n-th value from a list
REPLACE|T|Replaces characters at a set position
LET|G|Names parts of a formula so they are calculated once and read clearly
SEQUENCE|A|Generates a list of numbers 1,2,3... (spills)
TRANSPOSE|L|Flips rows into columns and columns into rows
HYPERLINK|L|Creates a clickable link
RAND|M|Random decimal between 0 and 1
RANDBETWEEN|M|Random whole number between two numbers
PRODUCT|M|Multiplies all the numbers
POWER|M|Raises a number to a power (same as ^)
SQRT|M|Square root
DAYS|D|Number of days between two dates
YEARFRAC|D|Fraction of a year between two dates (age, interest)
FV|F|Future value of an investment
PV|F|Present value of future payments
NPV|F|Net present value of uneven cash flows
IRR|F|Internal rate of return of cash flows
#3
TEXTSPLIT|A|Splits text into columns and/or rows by a delimiter
TEXTBEFORE|T|Text before a delimiter
TEXTAFTER|T|Text after a delimiter
VSTACK|A|Stacks ranges on top of each other
HSTACK|A|Puts ranges side by side
CHOOSECOLS|A|Keeps only the columns you list
CHOOSEROWS|A|Keeps only the rows you list
TAKE|A|Keeps the first or last n rows/columns
DROP|A|Removes the first or last n rows/columns
TOCOL|A|Turns a range into one column
TOROW|A|Turns a range into one row
WRAPROWS|A|Wraps a list into rows of a set width
WRAPCOLS|A|Wraps a list into columns of a set height
EXPAND|A|Pads an array to a bigger size
GROUPBY|A|Formula-based summary: groups rows and aggregates (like a mini PivotTable)
PIVOTBY|A|Formula-based PivotTable with row and column groups
PERCENTOF|M|Share of a subset in a total (pairs with GROUPBY)
TRIMRANGE|A|Trims empty rows/columns from the edges of a range
FLATTEN|A|Expands lists stored inside cells back out into rows (new Sept 2026, Beta Channel)
HAS|A|TRUE if a value appears anywhere in an array or in-cell list (new Sept 2026, Beta)
HASANY|A|TRUE if any of several values appear in an array or list (new Sept 2026, Beta)
HASALL|A|TRUE only if all of several values appear in an array or list (new Sept 2026, Beta)
IMPORTCSV|W|Imports a CSV file as a refreshable dynamic array (new 2026, Insider)
IMPORTTEXT|W|Imports a TXT/CSV/TSV file with your choice of delimiter (new 2026, Insider)
LAMBDA|G|Creates your own reusable function
MAP|A|Applies a LAMBDA to each item of an array
REDUCE|A|Rolls an array up into one value with a LAMBDA
SCAN|A|Running results of a LAMBDA (running totals)
BYROW|A|Applies a LAMBDA to each row
BYCOL|A|Applies a LAMBDA to each column
MAKEARRAY|A|Builds an array from a LAMBDA
ISOMITTED|I|Checks if a LAMBDA argument was left out
OFFSET|L|Reference shifted by rows/columns from a start cell (volatile)
INDIRECT|L|Turns text like "B2" into a real reference (volatile)
ROW|L|Row number of a reference
COLUMN|L|Column number of a reference
ROWS|L|Number of rows in a range
COLUMNS|L|Number of columns in a range
ADDRESS|L|Builds a cell address as text
LOOKUP|L|Older simple lookup in one row or column
AGGREGATE|M|19 calculations that can ignore errors and hidden rows
RANDARRAY|A|Array of random numbers
ISTEXT|I|TRUE if the value is text
ISERROR|I|TRUE for any error
ISNA|I|TRUE only for #N/A
ISERR|I|TRUE for any error except #N/A
ISEVEN|I|TRUE if the number is even
ISODD|I|TRUE if the number is odd
ISLOGICAL|I|TRUE if the value is TRUE or FALSE
ISFORMULA|I|TRUE if the cell holds a formula
ISREF|I|TRUE if the value is a reference
ISNONTEXT|I|TRUE if the value is not text
NA|I|Returns #N/A on purpose (useful in charts)
XOR|G|TRUE if an odd number of tests are TRUE
TRUE|G|The logical value TRUE
FALSE|G|The logical value FALSE
STDEV.S|S|Standard deviation of a sample
STDEV.P|S|Standard deviation of a whole population
VAR.S|S|Variance of a sample
VAR.P|S|Variance of a population
MODE.SNGL|S|Most frequent value
MODE.MULT|S|All most-frequent values (spills)
PERCENTILE.INC|S|Value at a percentile (0-1 inclusive)
PERCENTILE.EXC|S|Value at a percentile (exclusive)
QUARTILE.INC|S|Quartile of a data set
QUARTILE.EXC|S|Quartile (exclusive method)
PERCENTRANK.INC|S|Percentile rank of a value
RANK.AVG|S|Rank, averaging ties
CORREL|S|Correlation between two data sets (-1 to 1)
FORECAST.LINEAR|S|Predicts a value along a straight-line trend
FORECAST.ETS|S|Forecast using exponential smoothing (seasonal data)
TREND|S|Values along a linear trend
GROWTH|S|Values along an exponential trend
SLOPE|S|Slope of the best-fit line
INTERCEPT|S|Y-intercept of the best-fit line
RSQ|S|R-squared of the best-fit line
FREQUENCY|S|Counts how many values fall into bins
XNPV|F|NPV with exact dates
XIRR|F|IRR with exact dates
RATE|F|Interest rate per period of a loan/annuity
NPER|F|Number of payment periods
IPMT|F|Interest part of a payment
PPMT|F|Principal part of a payment
CUMIPMT|F|Total interest paid between two periods
CUMPRINC|F|Total principal paid between two periods
EFFECT|F|Effective annual rate from a nominal rate
NOMINAL|F|Nominal annual rate from an effective rate
MIRR|F|Modified IRR using finance and reinvest rates
SLN|F|Straight-line depreciation
DB|F|Fixed-declining balance depreciation
DDB|F|Double-declining balance depreciation
TIME|D|Builds a time from hours, minutes, seconds
HOUR|D|Hour of a time
MINUTE|D|Minute of a time
SECOND|D|Second of a time
DATEVALUE|D|Converts a date stored as text into a real date
TIMEVALUE|D|Converts a time stored as text into a real time
WEEKNUM|D|Week number of the year
ISOWEEKNUM|D|ISO week number of the year
NETWORKDAYS.INTL|D|Working days with custom weekend days
WORKDAY.INTL|D|Working-day date with custom weekend days
DAYS360|D|Days between dates on a 360-day year (accounting)
CEILING.MATH|M|Rounds up to a multiple
FLOOR.MATH|M|Rounds down to a multiple
MROUND|M|Rounds to the nearest multiple
TRUNC|M|Cuts off decimals without rounding
SIGN|M|1, 0 or -1 depending on the sign
CLEAN|T|Removes non-printing characters
REPT|T|Repeats text a number of times
EXACT|T|TRUE if two texts match exactly, case included
CHAR|T|Character from a code number (CHAR(10) = line break)
CODE|T|Code number of the first character
NUMBERVALUE|T|Text to number with custom separators
FIXED|T|Number as text with fixed decimals
DOLLAR|T|Number as currency text
FORMULATEXT|L|Shows the formula in a cell as text
GETPIVOTDATA|L|Pulls a value out of a PivotTable
IMAGE|L|Puts a picture from a web address into a cell
REGEXTEST|T|TRUE if text matches a regular-expression pattern
REGEXEXTRACT|T|Extracts text that matches a pattern
REGEXREPLACE|T|Replaces text that matches a pattern
TRANSLATE|T|Translates text between languages (Microsoft 365)
DETECTLANGUAGE|T|Detects the language of text (Microsoft 365)
PY|W|Runs Python in a cell (Python in Excel)
STOCKHISTORY|W|Historical stock and currency prices
FIELDVALUE|W|Reads a field from a linked data type (Stocks, Geography)
ARRAYTOTEXT|T|Array shown as one text string
VALUETOTEXT|T|Any value shown as text
CONVERT|E|Converts units (miles to km, F to C, lbs to kg...)
LOG|M|Logarithm to any base
LOG10|M|Base-10 logarithm
LN|M|Natural logarithm
EXP|M|e raised to a power
PI|M|The number 3.14159...
SUMSQ|M|Sum of squares
MMULT|M|Matrix multiplication
CELL|I|Information about a cell (address, format, file name)
SHEET|I|Sheet number
SHEETS|I|Number of sheets
TYPE|I|Number for the data type of a value
ERROR.TYPE|I|Number for the type of an error
N|I|Converts a value to a number
T|T|Returns text, or empty text for non-text
#4
COMBIN|M|Number of combinations (order does not matter)
COMBINA|M|Combinations with repetition
PERMUT|S|Number of permutations (order matters)
PERMUTATIONA|S|Permutations with repetition
FACT|M|Factorial (5! = 120)
FACTDOUBLE|M|Double factorial
GCD|M|Greatest common divisor
LCM|M|Least common multiple
QUOTIENT|M|Whole-number part of a division
EVEN|M|Rounds up to the nearest even number
ODD|M|Rounds up to the nearest odd number
CEILING.PRECISE|M|Rounds up to a multiple regardless of sign
FLOOR.PRECISE|M|Rounds down to a multiple regardless of sign
ISO.CEILING|M|Rounds up to a multiple (ISO standard)
MULTINOMIAL|M|Multinomial of a set of numbers
SERIESSUM|M|Sum of a power series
SQRTPI|M|Square root of a number times pi
SUMX2MY2|M|Sum of differences of squares
SUMX2PY2|M|Sum of sums of squares
SUMXMY2|M|Sum of squares of differences
MDETERM|M|Determinant of a matrix
MINVERSE|M|Inverse of a matrix
MUNIT|M|Identity matrix
ROMAN|M|Number to Roman numerals
ARABIC|M|Roman numerals to a number
BASE|M|Number to text in another base
DECIMAL|M|Text in another base to a decimal number
RADIANS|M|Degrees to radians
DEGREES|M|Radians to degrees
SIN|M|Sine
COS|M|Cosine
TAN|M|Tangent
ASIN|M|Arcsine
ACOS|M|Arccosine
ATAN|M|Arctangent
ATAN2|M|Arctangent from x and y coordinates
SINH|M|Hyperbolic sine
COSH|M|Hyperbolic cosine
TANH|M|Hyperbolic tangent
ASINH|M|Inverse hyperbolic sine
ACOSH|M|Inverse hyperbolic cosine
ATANH|M|Inverse hyperbolic tangent
SEC|M|Secant
CSC|M|Cosecant
COT|M|Cotangent
SECH|M|Hyperbolic secant
CSCH|M|Hyperbolic cosecant
COTH|M|Hyperbolic cotangent
ACOT|M|Arccotangent
ACOTH|M|Inverse hyperbolic cotangent
AVERAGEA|S|Average counting text as 0 and TRUE as 1
MAXA|S|Max including logical values and text
MINA|S|Min including logical values and text
STDEVA|S|Sample standard deviation including text/logicals
STDEVPA|S|Population standard deviation including text/logicals
VARA|S|Sample variance including text/logicals
VARPA|S|Population variance including text/logicals
AVEDEV|S|Average distance of points from their mean
DEVSQ|S|Sum of squared deviations
GEOMEAN|S|Geometric mean (average growth rate)
HARMEAN|S|Harmonic mean
TRIMMEAN|S|Average after trimming the top and bottom outliers
KURT|S|Kurtosis (how heavy the tails are)
SKEW|S|Skewness of a sample
SKEW.P|S|Skewness of a population
STANDARDIZE|S|Z-score of a value
COVARIANCE.P|S|Population covariance
COVARIANCE.S|S|Sample covariance
PEARSON|S|Pearson correlation coefficient
PROB|S|Probability that values fall in a range
LINEST|S|Full linear regression statistics
LOGEST|S|Exponential regression statistics
STEYX|S|Standard error of predicted y
FORECAST.ETS.CONFINT|S|Confidence interval of an ETS forecast
FORECAST.ETS.SEASONALITY|S|Detected season length
FORECAST.ETS.STAT|S|Statistics about an ETS forecast
PERCENTRANK.EXC|S|Percentile rank (exclusive)
NORM.DIST|S|Normal distribution
NORM.INV|S|Inverse normal distribution
NORM.S.DIST|S|Standard normal distribution
NORM.S.INV|S|Inverse standard normal
LOGNORM.DIST|S|Lognormal distribution
LOGNORM.INV|S|Inverse lognormal
BINOM.DIST|S|Binomial probability
BINOM.DIST.RANGE|S|Binomial probability over a range of successes
BINOM.INV|S|Smallest value where binomial CDF reaches a level
NEGBINOM.DIST|S|Negative binomial distribution
POISSON.DIST|S|Poisson distribution
EXPON.DIST|S|Exponential distribution
GAMMA|S|Gamma function value
GAMMA.DIST|S|Gamma distribution
GAMMA.INV|S|Inverse gamma distribution
GAMMALN|S|Natural log of the gamma function
GAMMALN.PRECISE|S|Natural log of gamma (precise)
BETA.DIST|S|Beta distribution
BETA.INV|S|Inverse beta distribution
CHISQ.DIST|S|Chi-squared distribution
CHISQ.DIST.RT|S|Right-tailed chi-squared
CHISQ.INV|S|Inverse chi-squared
CHISQ.INV.RT|S|Inverse right-tailed chi-squared
CHISQ.TEST|S|Chi-squared test of independence
F.DIST|S|F distribution
F.DIST.RT|S|Right-tailed F distribution
F.INV|S|Inverse F distribution
F.INV.RT|S|Inverse right-tailed F
F.TEST|S|F-test of two variances
T.DIST|S|Student's t distribution
T.DIST.2T|S|Two-tailed t distribution
T.DIST.RT|S|Right-tailed t distribution
T.INV|S|Inverse t distribution
T.INV.2T|S|Two-tailed inverse t
T.TEST|S|t-test probability
Z.TEST|S|One-tailed z-test p-value
CONFIDENCE.NORM|S|Confidence interval (normal)
CONFIDENCE.T|S|Confidence interval (t distribution)
HYPGEOM.DIST|S|Hypergeometric distribution
WEIBULL.DIST|S|Weibull distribution
FISHER|S|Fisher transformation
FISHERINV|S|Inverse Fisher transformation
PHI|S|Standard normal density
GAUSS|S|Probability between mean and z standard deviations
SYD|F|Sum-of-years' digits depreciation
VDB|F|Variable declining balance depreciation
ACCRINT|F|Accrued interest on a periodic-interest security
ACCRINTM|F|Accrued interest paid at maturity
AMORDEGRC|F|French accounting depreciation (with coefficient)
AMORLINC|F|French accounting depreciation (linear)
COUPDAYBS|F|Days from coupon start to settlement
COUPDAYS|F|Days in the coupon period
COUPDAYSNC|F|Days from settlement to next coupon
COUPNCD|F|Next coupon date
COUPNUM|F|Number of coupons remaining
COUPPCD|F|Previous coupon date
DISC|F|Discount rate of a security
DOLLARDE|F|Fractional dollar price to decimal
DOLLARFR|F|Decimal dollar price to fraction
DURATION|F|Macaulay duration of a bond
MDURATION|F|Modified duration of a bond
FVSCHEDULE|F|Future value with changing interest rates
INTRATE|F|Interest rate of a fully invested security
ISPMT|F|Interest paid in a period (straight-line loan)
ODDFPRICE|F|Price of a bond with an odd first period
ODDFYIELD|F|Yield with an odd first period
ODDLPRICE|F|Price with an odd last period
ODDLYIELD|F|Yield with an odd last period
PDURATION|F|Periods needed to reach a target value
PRICE|F|Price per $100 of a coupon bond
PRICEDISC|F|Price of a discounted security
PRICEMAT|F|Price of a security paying at maturity
RECEIVED|F|Amount received at maturity
RRI|F|Equivalent growth rate (CAGR)
TBILLEQ|F|Bond-equivalent yield of a Treasury bill
TBILLPRICE|F|Price of a Treasury bill
TBILLYIELD|F|Yield of a Treasury bill
YIELD|F|Yield of a coupon bond
YIELDDISC|F|Yield of a discounted security
YIELDMAT|F|Yield of a security paying at maturity
DSUM|B|Sum of database records matching criteria
DCOUNT|B|Counts numeric database records matching criteria
DCOUNTA|B|Counts non-blank database records matching criteria
DAVERAGE|B|Average of matching database records
DGET|B|Single record that matches criteria
DMAX|B|Max of matching records
DMIN|B|Min of matching records
DPRODUCT|B|Product of matching records
DSTDEV|B|Sample standard deviation of matching records
DSTDEVP|B|Population standard deviation of matching records
DVAR|B|Sample variance of matching records
DVARP|B|Population variance of matching records
UNICHAR|T|Unicode character from a number
UNICODE|T|Unicode number of the first character
INFO|I|Information about the operating environment
AREAS|L|Number of areas in a reference
ENCODEURL|W|URL-encodes text
WEBSERVICE|W|Gets data from a web service (Windows)
FILTERXML|W|Pulls data out of XML (Windows)
ASC|T|Full-width to half-width characters (Asian languages)
JIS|T|Half-width to full-width characters (Japanese)
DBCS|T|Half-width to full-width characters
PHONETIC|T|Phonetic (furigana) text
BAHTTEXT|T|Number as Thai text
FINDB|T|FIND counting bytes (double-byte languages)
SEARCHB|T|SEARCH counting bytes
LEFTB|T|LEFT counting bytes
RIGHTB|T|RIGHT counting bytes
MIDB|T|MID counting bytes
LENB|T|LEN counting bytes
REPLACEB|T|REPLACE counting bytes
#5
CUBEVALUE|C|Value from an OLAP cube / Data Model
CUBEMEMBER|C|Member from a cube
CUBESET|C|Set of members from a cube
CUBESETCOUNT|C|Number of items in a cube set
CUBERANKEDMEMBER|C|Nth member of a cube set
CUBEMEMBERPROPERTY|C|Property of a cube member
CUBEKPIMEMBER|C|KPI property from a cube
DEC2BIN|E|Decimal to binary
DEC2HEX|E|Decimal to hexadecimal
DEC2OCT|E|Decimal to octal
BIN2DEC|E|Binary to decimal
BIN2HEX|E|Binary to hexadecimal
BIN2OCT|E|Binary to octal
HEX2DEC|E|Hexadecimal to decimal
HEX2BIN|E|Hexadecimal to binary
HEX2OCT|E|Hexadecimal to octal
OCT2DEC|E|Octal to decimal
OCT2BIN|E|Octal to binary
OCT2HEX|E|Octal to hexadecimal
BITAND|E|Bitwise AND
BITOR|E|Bitwise OR
BITXOR|E|Bitwise exclusive OR
BITLSHIFT|E|Shifts bits left
BITRSHIFT|E|Shifts bits right
DELTA|E|1 if two numbers are equal, else 0
GESTEP|E|1 if a number is at least a step value
ERF|E|Error function
ERF.PRECISE|E|Error function (precise)
ERFC|E|Complementary error function
ERFC.PRECISE|E|Complementary error function (precise)
BESSELI|E|Modified Bessel function In(x)
BESSELJ|E|Bessel function Jn(x)
BESSELK|E|Modified Bessel function Kn(x)
BESSELY|E|Bessel function Yn(x)
COMPLEX|E|Builds a complex number
IMABS|E|Absolute value of a complex number
IMAGINARY|E|Imaginary part
IMREAL|E|Real part
IMARGUMENT|E|Angle of a complex number
IMCONJUGATE|E|Complex conjugate
IMSUM|E|Adds complex numbers
IMSUB|E|Subtracts complex numbers
IMPRODUCT|E|Multiplies complex numbers
IMDIV|E|Divides complex numbers
IMPOWER|E|Complex number to a power
IMSQRT|E|Square root of a complex number
IMEXP|E|Exponential of a complex number
IMLN|E|Natural log of a complex number
IMLOG10|E|Base-10 log of a complex number
IMLOG2|E|Base-2 log of a complex number
IMSIN|E|Sine of a complex number
IMCOS|E|Cosine of a complex number
IMTAN|E|Tangent of a complex number
IMSEC|E|Secant of a complex number
IMCSC|E|Cosecant of a complex number
IMCOT|E|Cotangent of a complex number
IMSINH|E|Hyperbolic sine of a complex number
IMCOSH|E|Hyperbolic cosine of a complex number
IMSECH|E|Hyperbolic secant of a complex number
IMCSCH|E|Hyperbolic cosecant of a complex number
CALL|W|Calls a procedure in a code library (legacy)
REGISTER.ID|W|ID of a registered code resource (legacy)
EUROCONVERT|W|Euro currency conversion (old add-in)
RTD|W|Real-time data from a COM server program (live feeds)
COPILOT|X|RETIRED Sep 14, 2026: used to ask Copilot AI inside a cell
RANK|X|Old RANK (use RANK.EQ)
STDEV|X|Old STDEV (use STDEV.S)
STDEVP|X|Old STDEVP (use STDEV.P)
VAR|X|Old VAR (use VAR.S)
VARP|X|Old VARP (use VAR.P)
MODE|X|Old MODE (use MODE.SNGL)
PERCENTILE|X|Old PERCENTILE (use PERCENTILE.INC)
PERCENTRANK|X|Old PERCENTRANK (use PERCENTRANK.INC)
QUARTILE|X|Old QUARTILE (use QUARTILE.INC)
FORECAST|X|Old FORECAST (use FORECAST.LINEAR)
CEILING|X|Old CEILING (use CEILING.MATH)
FLOOR|X|Old FLOOR (use FLOOR.MATH)
COVAR|X|Old COVAR (use COVARIANCE.P)
NORMDIST|X|Old NORMDIST (use NORM.DIST)
NORMINV|X|Old NORMINV (use NORM.INV)
NORMSDIST|X|Old NORMSDIST (use NORM.S.DIST)
NORMSINV|X|Old NORMSINV (use NORM.S.INV)
LOGNORMDIST|X|Old LOGNORMDIST (use LOGNORM.DIST)
LOGINV|X|Old LOGINV (use LOGNORM.INV)
BINOMDIST|X|Old BINOMDIST (use BINOM.DIST)
CRITBINOM|X|Old CRITBINOM (use BINOM.INV)
NEGBINOMDIST|X|Old NEGBINOMDIST (use NEGBINOM.DIST)
POISSON|X|Old POISSON (use POISSON.DIST)
EXPONDIST|X|Old EXPONDIST (use EXPON.DIST)
GAMMADIST|X|Old GAMMADIST (use GAMMA.DIST)
GAMMAINV|X|Old GAMMAINV (use GAMMA.INV)
BETADIST|X|Old BETADIST (use BETA.DIST)
BETAINV|X|Old BETAINV (use BETA.INV)
CHIDIST|X|Old CHIDIST (use CHISQ.DIST.RT)
CHIINV|X|Old CHIINV (use CHISQ.INV.RT)
CHITEST|X|Old CHITEST (use CHISQ.TEST)
FDIST|X|Old FDIST (use F.DIST.RT)
FINV|X|Old FINV (use F.INV.RT)
FTEST|X|Old FTEST (use F.TEST)
TDIST|X|Old TDIST (use T.DIST.2T / T.DIST.RT)
TINV|X|Old TINV (use T.INV.2T)
TTEST|X|Old TTEST (use T.TEST)
ZTEST|X|Old ZTEST (use Z.TEST)
CONFIDENCE|X|Old CONFIDENCE (use CONFIDENCE.NORM)
HYPGEOMDIST|X|Old HYPGEOMDIST (use HYPGEOM.DIST)
WEIBULL|X|Old WEIBULL (use WEIBULL.DIST)
#6
EVALUATE|Z|Calculates a formula written as text, e.g. "5*(2+3)" (Excel 4.0 macro, via Name Manager)
GET.CELL|Z|Info about a cell: formula, address, type, displayed text... (Excel 4.0 macro, via Name Manager)
NUMBERSTRING|Z|Number written in Chinese numerals, 3 styles (hidden function)
DATESTRING|Z|Date as a "yy年mm月dd日" text string (hidden function)
GET.WORKBOOK|Z|Sheet names and workbook info (Excel 4.0 macro, via Name Manager)
GET.DOCUMENT|Z|Current sheet name and size info (Excel 4.0 macro, via Name Manager)
FILES|Z|List of file names in a folder (Excel 4.0 macro, via Name Manager)`;
/* Deep detail for the most useful functions: [syntax, example on the practice sheet, why it helps you] */
const DETAIL={
SUM:['=SUM(number1, [number2], ...)','=SUM(D2:D9)','Totals anything in seconds: sales, expenses, hours, grades. Alt+= writes it for you.'],
AVERAGE:['=AVERAGE(number1, [number2], ...)','=AVERAGE(E2:E9)','Find the typical value: average price, test score or monthly spend. Blank cells are skipped, zeros are not.'],
IF:['=IF(logical_test, value_if_true, [value_if_false])','=IF(D2>20,"Big order","Small")','Lets the sheet make decisions: pass/fail, over budget, bonus or no bonus.'],
COUNT:['=COUNT(value1, [value2], ...)','=COUNT(D2:D9)','Counts only numbers, so it tells you how many entries actually have data.'],
COUNTA:['=COUNTA(value1, [value2], ...)','=COUNTA(A2:A9)','Counts anything filled in: names, responses, attendees.'],
MAX:['=MAX(number1, [number2], ...)','=MAX(G2:G9)','Spot the top sale, the highest score or the latest date.'],
MIN:['=MIN(number1, [number2], ...)','=MIN(D2:D9)','Spot the lowest price, slowest month or earliest date.'],
XLOOKUP:['=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])','=XLOOKUP("Chen",A2:A9,G2:G9)','The modern lookup: searches any direction, exact match by default, built-in "not found" message. Replaces VLOOKUP, HLOOKUP and most INDEX/MATCH.'],
VLOOKUP:['=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])','=VLOOKUP("Luis",A2:E9,4,FALSE)','Still in millions of files. Always end with FALSE for an exact match, or it guesses.'],
SUMIF:['=SUMIF(range, criteria, [sum_range])','=SUMIF(B2:B9,"East",G2:G9)','Totals by category: spending on food, sales in one region, hours for one person.'],
COUNTIF:['=COUNTIF(range, criteria)','=COUNTIF(C2:C9,"Laptop")','How many times something appears. Also great for finding duplicates: =COUNTIF(A:A,A2)>1.'],
IFERROR:['=IFERROR(value, value_if_error)','=IFERROR(VLOOKUP("Zoe",A2:E9,2,FALSE),"Not found")','Turns ugly #N/A and #DIV/0! into a clean message or 0. Use it on purpose, not to hide real mistakes.'],
ROUND:['=ROUND(number, num_digits)','=ROUND(AVERAGE(G2:G9),0)','Formatting only changes what you see; ROUND changes the real value, so totals add up to the cent.'],
SUMIFS:['=SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)','=SUMIFS(D2:D9,B2:B9,"West",C2:C9,"Keyboard")','The workhorse of reports: totals by region AND product AND month. Note the sum range comes first.'],
COUNTIFS:['=COUNTIFS(criteria_range1, criteria1, [criteria_range2, criteria2], ...)','=COUNTIFS(B2:B9,"East",D2:D9,">15")','Counts rows that pass several tests at once, like "East orders over 15 units".'],
CONCAT:['=CONCAT(text1, [text2], ...)','=CONCAT(A2," - ",B2)','Builds labels, full names and IDs. The & operator does the same: =A2&" - "&B2.'],
TODAY:['=TODAY()','=TODAY()','Days until a deadline: =due_date-TODAY(). Updates itself every day.'],
AND:['=AND(logical1, [logical2], ...)','=AND(D2>10,B2="East")','Combine tests inside IF: "bonus only if sales > 10 AND region is East".'],
OR:['=OR(logical1, [logical2], ...)','=OR(B2="West",D2>40)','Flag a row if any one of several things is true.'],
INDEX:['=INDEX(array, row_num, [column_num])','=INDEX(A2:A9,4)','Grabs a value by position. Paired with MATCH it becomes a flexible lookup that works in any version of Excel.'],
MATCH:['=MATCH(lookup_value, lookup_array, [match_type])','=MATCH("Chen",A2:A9,0)','Tells you where something is. Use 0 for exact match.'],
TRIM:['=TRIM(text)','=TRIM(A12)','Data pasted from websites and systems is full of extra spaces that break lookups. TRIM fixes them.'],
LEFT:['=LEFT(text, [num_chars])','=LEFT(C2,3)','Pull area codes, prefixes or the first letters of a code.'],
RIGHT:['=RIGHT(text, [num_chars])','=RIGHT(B2,2)','Grab the last digits of an ID, card or year.'],
LEN:['=LEN(text)','=LEN(C3)','Check that IDs or phone numbers have the right length; find hidden spaces.'],
TEXT:['=TEXT(value, format_text)','=TEXT(F2,"mmm d, yyyy")','Put nicely formatted numbers or dates inside sentences: ="Due "&TEXT(F2,"mmm d").'],
NOW:['=NOW()','=NOW()','Timestamps and time-until calculations. Format the cell to show the time.'],
UPPER:['=UPPER(text)','=UPPER(B2)','Standardize codes and state abbreviations.'],
LOWER:['=LOWER(text)','=LOWER(A2)','Clean email addresses and usernames.'],
PROPER:['=PROPER(text)','=PROPER(TRIM(A12))','Fix names typed in all caps or all lowercase.'],
AVERAGEIF:['=AVERAGEIF(range, criteria, [average_range])','=AVERAGEIF(C2:C9,"Monitor",D2:D9)','Average units per monitor order, average grade per class.'],
AVERAGEIFS:['=AVERAGEIFS(average_range, criteria_range1, criteria1, ...)','=AVERAGEIFS(D2:D9,B2:B9,"East",C2:C9,"Monitor")','Averages with several filters at once.'],
IFS:['=IFS(test1, value1, [test2, value2], ...)','=IFS(D2>=40,"High",D2>=15,"Medium",TRUE,"Low")','Replaces messy nested IFs for grades, tiers and commission bands. End with TRUE as a catch-all.'],
MID:['=MID(text, start_num, num_chars)','=MID(C3,2,3)','Pull the middle of a code, like the month out of an order number.'],
FIND:['=FIND(find_text, within_text, [start_num])','=FIND("o",C3)','Locate a character so LEFT/MID can cut at the right place.'],
SEARCH:['=SEARCH(find_text, within_text, [start_num])','=ISNUMBER(SEARCH("lap",C2))','Case-insensitive "does this contain...?" checks.'],
SUBSTITUTE:['=SUBSTITUTE(text, old_text, new_text, [instance_num])','=SUBSTITUTE(C2,"Laptop","Notebook")','Rename products, strip dashes from phone numbers, fix typos in bulk.'],
TEXTJOIN:['=TEXTJOIN(delimiter, ignore_empty, text1, ...)','=TEXTJOIN(", ",TRUE,UNIQUE(A2:A9))','Turn a list into one sentence: emails separated by ; or names separated by commas.'],
CONCATENATE:['=CONCATENATE(text1, [text2], ...)','=CONCATENATE(A2," ",C2)','You will see it in older files. New work: CONCAT or &.'],
DATE:['=DATE(year, month, day)','=DATE(2026,12,25)','Build real dates from separate columns so you can do math with them.'],
YEAR:['=YEAR(serial_number)','=YEAR(F2)','Group or filter data by year.'],
MONTH:['=MONTH(serial_number)','=MONTH(F4)','Monthly reports: pair with SUMIFS or a PivotTable.'],
DAY:['=DAY(serial_number)','=DAY(F2)','Get the day of the month, for billing or payday logic.'],
WEEKDAY:['=WEEKDAY(serial_number, [return_type])','=WEEKDAY(F2)','Flag weekend entries; 1 = Sunday by default, use 2 to start on Monday.'],
EOMONTH:['=EOMONTH(start_date, months)','=TEXT(EOMONTH(F2,0),"mm/dd/yyyy")','Month-end close dates, due dates and billing cycles.'],
EDATE:['=EDATE(start_date, months)','=TEXT(EDATE(F2,3),"mm/dd/yyyy")','Contract renewals, warranty ends, 90-day reviews.'],
DATEDIF:['=DATEDIF(start_date, end_date, unit)','=DATEDIF(F2,F9,"d")','Ages and tenure: units "y", "m", "d", "ym". Excel hides it from autocomplete but it works.'],
NETWORKDAYS:['=NETWORKDAYS(start_date, end_date, [holidays])','=NETWORKDAYS(F2,F9)','Business days for project plans and SLAs.'],
WORKDAY:['=WORKDAY(start_date, days, [holidays])','=TEXT(WORKDAY(F2,10),"mm/dd/yyyy")','"Ships in 10 business days" becomes a real date.'],
ROUNDUP:['=ROUNDUP(number, num_digits)','=ROUNDUP(D2/5,0)','How many boxes of 5 do I need? Always round up.'],
ROUNDDOWN:['=ROUNDDOWN(number, num_digits)','=ROUNDDOWN(E2/7,1)','Conservative estimates that never overstate.'],
INT:['=INT(number)','=INT(D2/5)','Whole units only: full boxes, whole hours.'],
ABS:['=ABS(number)','=ABS(D2-D3)','Size of a difference regardless of direction: variance analysis.'],
MOD:['=MOD(number, divisor)','=MOD(D2,5)','Leftovers, odd/even rows, every-nth-row tricks.'],
UNIQUE:['=UNIQUE(array, [by_col], [exactly_once])','=UNIQUE(B2:B9)','Instant list of distinct customers, products or regions that updates itself.'],
FILTER:['=FILTER(array, include, [if_empty])','=FILTER(A2:C9,B2:B9="West")','A live filtered copy of your data, perfect for dashboards and per-person reports.'],
SORT:['=SORT(array, [sort_index], [sort_order])','=SORT(D2:D9,1,-1)','Leaderboards that re-sort themselves. -1 = largest first.'],
SORTBY:['=SORTBY(array, by_array, [sort_order])','=SORTBY(A2:A9,G2:G9,-1)','Sort names by a different column, such as revenue.'],
SUMPRODUCT:['=SUMPRODUCT(array1, [array2], ...)','=SUMPRODUCT(D2:D9,E2:E9)','Total revenue without a helper column; weighted averages and grades.'],
MEDIAN:['=MEDIAN(number1, ...)','=MEDIAN(G2:G9)','The middle value. Better than average when a few huge numbers distort things (salaries, house prices).'],
LARGE:['=LARGE(array, k)','=LARGE(G2:G9,2)','Top 3 lists: k = 1, 2, 3.'],
SMALL:['=SMALL(array, k)','=SMALL(D2:D9,2)','Bottom performers or the next deadline.'],
'RANK.EQ':['=RANK.EQ(number, ref, [order])','=RANK.EQ(G2,G2:G9)','Rank salespeople, students or products.'],
COUNTBLANK:['=COUNTBLANK(range)','=COUNTBLANK(H2:H9)','How much data is missing? Great for checking forms and surveys.'],
ISBLANK:['=ISBLANK(value)','=ISBLANK(H2)','Show a formula only when data has been entered.'],
NOT:['=NOT(logical)','=NOT(B2="East")','Reverse a test: everything except one category.'],
IFNA:['=IFNA(value, value_if_na)','=IFNA(XLOOKUP("Zoe",A2:A9,D2:D9),"Missing")','Catches only "not found" errors, so real mistakes still show up. Safer than IFERROR for lookups.'],
HLOOKUP:['=HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup])','=HLOOKUP("Units",A1:G9,3,FALSE)','For data laid out sideways, like months across the top.'],
XMATCH:['=XMATCH(lookup_value, lookup_array, [match_mode], [search_mode])','=XMATCH("Maya",A2:A9,0,-1)','Find the last occurrence by searching from the bottom (search_mode -1).'],
MAXIFS:['=MAXIFS(max_range, criteria_range1, criteria1, ...)','=MAXIFS(D2:D9,B2:B9,"West")','Best result per region, latest date per customer.'],
MINIFS:['=MINIFS(min_range, criteria_range1, criteria1, ...)','=MINIFS(D2:D9,C2:C9,"Laptop")','Cheapest quote per supplier, first order date per customer.'],
SWITCH:['=SWITCH(expression, value1, result1, [default])','=SWITCH(B2,"East","E-Team","West","W-Team","Other")','Clean mapping of codes to names without nested IFs.'],
VALUE:['=VALUE(text)','=VALUE("42")+1','Fix "numbers stored as text" that will not add up.'],
PMT:['=PMT(rate, nper, pv, [fv], [type])','=PMT(6%/12,60,-25000)','Car loans, mortgages, student loans: monthly rate = yearly/12, periods = years*12.'],
SUBTOTAL:['=SUBTOTAL(function_num, ref1, ...)','=SUBTOTAL(9,D2:D9)','Totals that change when you filter the list. 9 = SUM, 1 = AVERAGE, 109 also skips manually hidden rows.'],
ISNUMBER:['=ISNUMBER(value)','=ISNUMBER(SEARCH("key",C2))','The classic "contains text" test when wrapped around SEARCH.'],
CHOOSE:['=CHOOSE(index_num, value1, value2, ...)','=CHOOSE(2,"Q1","Q2","Q3")','Turn a number into a label: quarter, scenario, day name.'],
REPLACE:['=REPLACE(old_text, start_num, num_chars, new_text)','=REPLACE(C2,1,3,"Pal")','Mask account numbers or swap a fixed-position code.'],
LET:['=LET(name1, value1, [name2, value2, ...], calculation)','=LET(rev,D2*E2,IF(rev>5000,"Top","OK"))','Name a piece once, reuse it. Formulas get shorter, faster and readable.'],
SEQUENCE:['=SEQUENCE(rows, [columns], [start], [step])','=SEQUENCE(5)','Numbered lists, calendars, schedules generated by one formula.'],
TRANSPOSE:['=TRANSPOSE(array)','=TRANSPOSE(A1:C1)','Turn a header row into a column (or paste-special Transpose for static data).'],
RAND:['=RAND()','=RAND()','Random samples, shuffling a list (sort by a RAND column), simulations.'],
RANDBETWEEN:['=RANDBETWEEN(bottom, top)','=RANDBETWEEN(1,100)','Practice data, random picks, dice rolls.'],
PRODUCT:['=PRODUCT(number1, ...)','=PRODUCT(D2,E2)','Multiply many factors at once, like compounding growth rates.'],
POWER:['=POWER(number, power)','=POWER(1.05,10)','Growth over time: (1 + rate) ^ years.'],
SQRT:['=SQRT(number)','=SQRT(144)','Geometry, standard deviation by hand, volatility.'],
DAYS:['=DAYS(end_date, start_date)','=DAYS(F9,F2)','Days between two dates (subtracting the dates works too).'],
FV:['=FV(rate, nper, pmt, [pv], [type])','=FV(7%,10,-1000)','How big does $1,000 a year grow at 7% for 10 years?'],
PV:['=PV(rate, nper, pmt, [fv], [type])','=PV(5%,20,-10000)','What is a stream of future payments worth today?'],
NPV:['=NPV(rate, value1, [value2], ...)','=NPV(8%,3000,4200,6800)-10000','Is an investment worth it? Note: NPV assumes the first value is one period away, so add the upfront cost separately.'],
IRR:['=IRR(values, [guess])','=IRR(H2:H6)','The return rate that makes NPV zero. Put an upfront negative cash flow first, then the inflows, in H2:H6 to try it.'],
TEXTSPLIT:['=TEXTSPLIT(text, col_delimiter, [row_delimiter])','=TEXTSPLIT("red,green,blue",",")','Split "Last, First" or CSV text into columns with one formula.'],
TEXTBEFORE:['=TEXTBEFORE(text, delimiter, [instance_num])','=TEXTBEFORE("anna@mail.com","@")','Usernames from emails, first names from full names.'],
TEXTAFTER:['=TEXTAFTER(text, delimiter, [instance_num])','=TEXTAFTER("anna@mail.com","@")','Email domains, last names, file extensions.'],
VSTACK:['=VSTACK(array1, [array2], ...)','=VSTACK(A1:C1,A2:C3)','Combine lists from several sheets into one.'],
HSTACK:['=HSTACK(array1, [array2], ...)','=HSTACK(A2:A4,D2:D4)','Build a custom report from chosen columns.'],
CHOOSECOLS:['=CHOOSECOLS(array, col_num1, ...)','=CHOOSECOLS(A2:G4,1,7)','Pick only the columns you need, in any order.'],
TAKE:['=TAKE(array, rows, [columns])','=TAKE(SORT(G2:G9,1,-1),3)','Top-N lists: sort, then take the first 3.'],
DROP:['=DROP(array, rows, [columns])','=DROP(A1:C4,1)','Remove header rows or totals from a range.'],
TOCOL:['=TOCOL(array)','=TOCOL(A2:B3)','Flatten a grid into one list.'],
CHOOSEROWS:['=CHOOSEROWS(array, row_num1, ...)','=CHOOSEROWS(A2:C9,1,-1)','First and last rows of a list.'],
'STDEV.S':['=STDEV.S(number1, ...)','=STDEV.S(D2:D9)','How spread out are the numbers? Key for quality control and risk.'],
CORREL:['=CORREL(array1, array2)','=CORREL(D2:D9,E2:E9)','Do two things move together? Here: higher price, fewer units.'],
ROW:['=ROW([reference])','=ROW(C5)','Row numbers for numbering lists and alternating patterns.'],
COLUMN:['=COLUMN([reference])','=COLUMN(C5)','Make VLOOKUP column numbers update when you copy across.'],
ROWS:['=ROWS(array)','=ROWS(A2:A9)','Size of a range, useful in dynamic formulas.'],
TRUNC:['=TRUNC(number, [digits])','=TRUNC(-4.7)','Drop decimals with no rounding (different from INT on negatives).'],
MROUND:['=MROUND(number, multiple)','=MROUND(E3,25)','Round prices to the nearest 5 or 25, times to the nearest 15 minutes.'],
'CEILING.MATH':['=CEILING.MATH(number, [significance])','=CEILING.MATH(E3,100)','Round up to the next 100, the next whole case, the next 0.99 price.'],
REPT:['=REPT(text, number_times)','=REPT("|",D2)','In-cell bar charts and padding.'],
EXACT:['=EXACT(text1, text2)','=EXACT("abc","ABC")','Case-sensitive comparisons for passwords or codes.'],
CHAR:['=CHAR(number)','="Line1"&CHAR(10)&"Line2"','CHAR(10) adds a line break inside a formula (turn on Wrap Text).'],
ISTEXT:['=ISTEXT(value)','=ISTEXT(D2)','Catch numbers stored as text.'],
ISERROR:['=ISERROR(value)','=ISERROR(1/0)','Check for any error before doing something.'],
XOR:['=XOR(logical1, ...)','=XOR(D2>10,B2="East")','True when exactly one (or an odd number) of conditions is true.'],
TIME:['=TIME(hour, minute, second)','=TIME(9,30,0)','Build times for schedules and timesheets.'],
SIGN:['=SIGN(number)','=SIGN(-12)','Up or down? Direction of a change.'],
LOG:['=LOG(number, [base])','=LOG(1000)','Growth math and scientific scales.'],
PI:['=PI()','=PI()*3^2','Circle area and other geometry.'],
EXP:['=EXP(number)','=EXP(1)','Continuous compounding and growth models.'],
QUOTIENT:['=QUOTIENT(numerator, denominator)','=QUOTIENT(D8,12)','Full dozens, full boxes, full weeks.'],
FACT:['=FACT(number)','=FACT(5)','Probability and counting problems.'],
EVEN:['=EVEN(number)','=EVEN(3)','Pairs: round up to an even count.'],
ODD:['=ODD(number)','=ODD(4)','Round up to an odd number.'],
'VAR.S':['=VAR.S(number1, ...)','=VAR.S(D2:D9)','Variance, the square of standard deviation.'],
'MODE.SNGL':['=MODE.SNGL(number1, ...)','=MODE.SNGL(E2:E9)','The most common value, like the most common price.']};
