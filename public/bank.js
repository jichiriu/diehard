/* DIEHARD question bank v1.
   mc: [question, correct, wrong1, wrong2, wrong3, difficulty 1-5, category, era]
   op: [question, category, era, difficulty, "Answer~alias~alias*rarity|..."]  rarity 1 common .. 5 obscure (starting weight until real data exists)
   dp: [question, category, era, "Answer~alias|..."]
   category: h history, p players, c championships/playoffs, i records & coaching (Basketball IQ). era: o = before 2010, n = 2010 on.
   A doc at bank/<TEAM> in the artifact database with the same {mc,op,dp} shape replaces a team's pools without a rebuild. */
window.FC_BANK = {};
function B(t, d) { window.FC_BANK[t] = d; }

B("ATL", {
mc: [
["Immediately before moving to Atlanta in 1968, the Hawks played in which city?", "St. Louis", "Kansas City", "Cincinnati", "Buffalo", 2, "h", "o"],
["The Hawks' only NBA championship came in which year?", "1958", "1961", "1970", "1987", 3, "c", "o"],
["What was Dominique Wilkins' nickname?", "The Human Highlight Film", "The Glide", "The Big Dipper", "Air Canada", 1, "p", "o"],
["How many regular-season games did the 2014-15 Hawks win, a franchise record?", "60", "56", "57", "64", 3, "i", "n"],
["Atlanta traded Luka Dončić's draft rights to Dallas in 2018 and came away with which player?", "Trae Young", "Kevin Huerter", "John Collins", "De'Andre Hunter", 1, "p", "n"],
["Which team ended the Hawks' 2021 run in the Eastern Conference Finals?", "Milwaukee Bucks", "Philadelphia 76ers", "New York Knicks", "Brooklyn Nets", 2, "c", "n"]
],
op: [
["Name one of the four Hawks who made the 2015 All-Star Game.", "p", "n", 2, "Al Horford*1|Paul Millsap*2|Jeff Teague*3|Kyle Korver*3"],
["Name a player whose jersey number the Hawks have retired.", "h", "o", 3, "Bob Pettit*2|Dominique Wilkins~nique~dominique*1|Lou Hudson~sweet lou*4|Dikembe Mutombo~mutombo~deke*2|Pete Maravich*3"],
["Skip the stars. Name the most forgotten player you can from the 60-win 2014-15 Hawks roster.", "c", "n", 3, "Pero Antić~pero antic*4|Kent Bazemore*3|Elton Brand*3|DeMarre Carroll*3|Austin Daye*5|Al Horford*1|John Jenkins*5|Kyle Korver*1|Shelvin Mack*4|Paul Millsap*1|Mike Muscala*4|Adreian Payne*4|Dennis Schröder~dennis schroder*2|Mike Scott*4|Thabo Sefolosha*3|Jeff Teague*1"],
["Name a Hawks head coach since 2000.", "i", "n", 3, "Lon Kruger*5|Terry Stotts*4|Mike Woodson*2|Larry Drew*3|Mike Budenholzer~bud*1|Lloyd Pierce*3|Nate McMillan*2|Quin Snyder*2|Lenny Wilkens*3|Joe Prunty*5"]
],
dp: [
["With the No. 3 pick in the 2007 draft, the Hawks selected which big man?", "p", "o", "Al Horford"],
["Who coached the Hawks to the 2021 Eastern Conference Finals?", "i", "n", "Nate McMillan"],
["Who scored 50 points in the 1958 Finals clincher to win the Hawks' only title?", "c", "o", "Bob Pettit"],
["With the No. 2 pick in 2005, passing on Chris Paul, the Hawks drafted whom?", "h", "o", "Marvin Williams"]
]});

B("BOS", {
mc: [
["How many NBA championships have the Celtics won?", "18", "17", "16", "19", 2, "c", "n"],
["How many championships did Bill Russell win as a player?", "11", "8", "9", "10", 2, "c", "o"],
["Who did the Celtics beat in the 2008 Finals?", "Los Angeles Lakers", "San Antonio Spurs", "Dallas Mavericks", "Detroit Pistons", 1, "c", "o"],
["Who was Finals MVP for Boston in 2024?", "Jaylen Brown", "Jayson Tatum", "Jrue Holiday", "Kristaps Porziņģis", 2, "c", "n"],
["'Havlicek stole the ball!' came in the 1965 playoffs against which team?", "Philadelphia 76ers", "New York Knicks", "Syracuse Nationals", "Baltimore Bullets", 4, "c", "o"],
["What did Red Auerbach famously light on the bench when a win was in hand?", "A cigar", "A pipe", "A sparkler", "A candle", 1, "h", "o"]
],
op: [
["Name a Celtic who won NBA MVP.", "p", "o", 2, "Larry Bird*1|Bill Russell*1|Dave Cowens*4|Bob Cousy*3"],
["Name the deepest bench guy you remember from the 2008 champion Celtics roster.", "c", "o", 2, "Ray Allen*1|Tony Allen*3|P.J. Brown~pj brown*4|Sam Cassell*3|Glen Davis~big baby*3|Kevin Garnett~kg*1|Eddie House*3|Kendrick Perkins~perk*2|Paul Pierce~the truth*1|Scot Pollard*5|James Posey*3|Leon Powe*4|Gabe Pruitt*5|Rajon Rondo*1|Brian Scalabrine~scal*3"],
["Name a head coach who won a championship with Boston.", "i", "o", 3, "Red Auerbach~arnold auerbach*1|Bill Russell*3|Tom Heinsohn~tommy heinsohn*3|Bill Fitch*5|K.C. Jones~kc jones*3|Doc Rivers*1|Joe Mazzulla*1"],
["Go past the starters: name the least-remembered player you can from the 2024 champion Celtics roster.", "c", "n", 2, "Dalano Banton*5|Oshae Brissett*5|Jaylen Brown*1|JD Davison*4|Sam Hauser*3|Jrue Holiday*1|Al Horford*2|Luke Kornet*4|Svi Mykhailiuk*5|Drew Peterson*4|Kristaps Porziņģis~porzingis~kp*1|Payton Pritchard*2|Neemias Queta*4|Jaden Springer*5|Lamar Stevens*4|Jayson Tatum*1|Xavier Tillman*4|Jordan Walsh*5|Derrick White*1"],
["Name a Celtic who won Finals MVP.", "c", "o", 3, "John Havlicek~hondo*3|Jo Jo White*5|Cedric Maxwell~cornbread*5|Larry Bird*1|Paul Pierce*1|Jaylen Brown*1"]
],
dp: [
["On draft night 2007, Boston sent the No. 5 pick to Seattle in the Ray Allen deal. Who was that pick?", "p", "o", "Jeff Green"],
["Which Celtic won Sixth Man of the Year in 1986?", "p", "o", "Bill Walton"],
["Which Celtic won Defensive Player of the Year in 2022?", "p", "n", "Marcus Smart"]
]});

B("BKN", {
mc: [
["Who led the Nets to two ABA championships in the 1970s?", "Julius Erving", "Rick Barry", "George Gervin", "Moses Malone", 2, "c", "o"],
["In which year did the Nets move to Brooklyn?", "2012", "2010", "2014", "2008", 2, "h", "n"],
["Who led New Jersey to back-to-back Finals in 2002 and 2003?", "Jason Kidd", "Vince Carter", "Stephon Marbury", "Kenyon Martin", 1, "c", "o"],
["Who did the Nets face in the 2002 Finals?", "Los Angeles Lakers", "San Antonio Spurs", "Sacramento Kings", "Dallas Mavericks", 2, "c", "o"],
["The 2013 trade with Boston brought Paul Pierce, Kevin Garnett and which guard to Brooklyn?", "Jason Terry", "Rajon Rondo", "Ray Allen", "Avery Bradley", 3, "h", "n"]
],
op: [
["Name one of the Nets' 2021 'Big Three'.", "p", "n", 1, "Kevin Durant~kd*1|Kyrie Irving*1|James Harden*1"],
["Name a player whose number the Nets have retired.", "h", "o", 4, "Drazen Petrovic~dražen petrović*2|Julius Erving~dr j~doctor j*1|Buck Williams*3|John Williamson*5|Bill Melchionni*5|Jason Kidd*1|Vince Carter~vinsanity*1"],
["Name a Nets All-Star since the move to Brooklyn in 2012.", "p", "n", 2, "Brook Lopez*3|Joe Johnson*3|D'Angelo Russell*3|Kevin Durant*1|Kyrie Irving*1|James Harden*1"],
["Name a player Brooklyn received from Phoenix in the 2023 Kevin Durant trade.", "h", "n", 3, "Mikal Bridges*1|Cam Johnson~cameron johnson*2|Jae Crowder*4"],
["Name a Net who made an All-Star team while the team played in New Jersey in the 2000s.", "p", "o", 3, "Jason Kidd*1|Vince Carter*1|Kenyon Martin*4"]
],
dp: [
["Which Net was named Rookie of the Year in 1991?", "p", "o", "Derrick Coleman"],
["Who coached the Nets to back-to-back Finals in 2002 and 2003?", "i", "o", "Byron Scott"],
["Who did the Nets take No. 1 overall in the 2000 draft?", "h", "o", "Kenyon Martin"]
]});

B("NYK", {
mc: [
["When did the Knicks win their most recent championship?", "2026", "1973", "1999", "1994", 1, "c", "n", 2026],
["Willis Reed famously limped onto the court before Game 7 of which Finals?", "1970", "1973", "1969", "1972", 3, "c", "o"],
["As what seed did the 1999 Knicks reach the Finals?", "8th", "6th", "7th", "5th", 3, "c", "o"],
["Larry Johnson's famous four-point play came in the 1999 Eastern Conference Finals against which team?", "Indiana Pacers", "Miami Heat", "Atlanta Hawks", "Philadelphia 76ers", 3, "c", "o"],
["Jalen Brunson signed with the Knicks in 2022 after playing for which team?", "Dallas Mavericks", "Boston Celtics", "Toronto Raptors", "Denver Nuggets", 1, "p", "n"],
["Patrick Ewing was taken with which pick in the 1985 draft?", "1st", "2nd", "3rd", "5th", 1, "p", "o"]
],
op: [
["Dig deep: name the most obscure player you can from the 1970 champion Knicks roster.", "c", "o", 3, "Dick Barnett*2|Nate Bowman*5|Bill Bradley*2|Dave DeBusschere*2|Walt Frazier~clyde*1|Bill Hosket*5|Don May*5|Willis Reed*1|Mike Riordan*4|Cazzie Russell*3|Dave Stallworth*4|John Warren*5"],
["Name a person whose number the Knicks have retired.", "h", "o", 3, "Walt Frazier~clyde*1|Dick Barnett*4|Earl Monroe~the pearl*2|Dick McGuire*5|Bill Bradley*3|Willis Reed*1|Dave DeBusschere*3|Patrick Ewing*1|Red Holzman*4"],
["Name a Knicks head coach since 2000.", "i", "n", 2, "Jeff Van Gundy*2|Don Chaney*4|Herb Williams*5|Lenny Wilkens*4|Larry Brown*3|Isiah Thomas*2|Mike D'Antoni*2|Mike Woodson*2|Derek Fisher*3|Kurt Rambis*4|Jeff Hornacek*3|David Fizdale*3|Mike Miller*5|Tom Thibodeau~thibs*1|Mike Brown*2"],
["Name a Knick who made an All-Star team since 2010.", "p", "n", 2, "Amar'e Stoudemire~amare stoudemire*2|Carmelo Anthony~melo*1|Tyson Chandler*4|Kristaps Porziņģis~porzingis~kp*3|Julius Randle*2|Jalen Brunson*1|Karl-Anthony Towns~kat*2|David Lee*4"]
],
dp: [
["Who set the Knicks' single-game scoring record with 62 points in 2014?", "i", "n", "Carmelo Anthony~melo"],
["Who coached the 1970 and 1973 champion Knicks?", "i", "o", "Red Holzman~william holzman"],
["Which Knick won Sixth Man of the Year in 1997?", "p", "o", "John Starks"]
]});

B("PHI", {
mc: [
["Before moving to Philadelphia in 1963, the 76ers were known as the...", "Syracuse Nationals", "Philadelphia Warriors", "Rochester Royals", "Tri-Cities Blackhawks", 2, "h", "o"],
["Who predicted the 1983 playoffs would go 'Fo, fo, fo'?", "Moses Malone", "Julius Erving", "Maurice Cheeks", "Andrew Toney", 2, "c", "o"],
["What was the 1966-67 76ers' regular-season record?", "68-13", "72-10", "65-17", "60-22", 4, "i", "o"],
["In the 2001 Finals, Allen Iverson famously stepped over which Laker?", "Tyronn Lue", "Derek Fisher", "Rick Fox", "Robert Horry", 2, "c", "o"],
["Which GM launched 'The Process' in 2013?", "Sam Hinkie", "Bryan Colangelo", "Daryl Morey", "Elton Brand", 1, "h", "n"],
["In which season-ending year did Joel Embiid win MVP?", "2023", "2022", "2021", "2024", 2, "p", "n"]
],
op: [
["Name a 76er who won NBA MVP.", "p", "o", 2, "Wilt Chamberlain~wilt*2|Julius Erving~dr j~doctor j*2|Moses Malone*2|Allen Iverson~ai*1|Joel Embiid*1"],
["Skip the stars. Name the most forgotten player you can from the 1983 champion 76ers roster.", "c", "o", 3, "J.J. Anderson*4|Maurice Cheeks~mo cheeks*2|Earl Cureton*5|Franklin Edwards*5|Julius Erving~dr j~doctor j*1|Marc Iavaroni*4|Clemon Johnson*4|Reggie Johnson*5|Bobby Jones*3|Moses Malone*1|Mark McNamara*5|Clint Richardson*4|Russ Schoene*5|Andrew Toney*2"],
["Name a player the 76ers drafted No. 1 overall.", "h", "o", 3, "Doug Collins*4|Allen Iverson*1|Ben Simmons*1|Markelle Fultz*2"],
["Name a 76er who made an All-Star team since 2015.", "p", "n", 1, "Joel Embiid*1|Ben Simmons*2|Tyrese Maxey*1"]
],
dp: [
["Which 76er won Sixth Man of the Year in 2001?", "p", "o", "Aaron McKie"],
["Who coached the 2001 76ers to the Finals?", "i", "o", "Larry Brown"],
["Who coached the 1967 champion 76ers?", "i", "o", "Alex Hannum"]
]});

B("TOR", {
mc: [
["What was the Raptors' inaugural season?", "1995-96", "1993-94", "1997-98", "1999-00", 1, "h", "o"],
["Kawhi Leonard's four-bounce Game 7 buzzer-beater in 2019 came against which team?", "Philadelphia 76ers", "Milwaukee Bucks", "Orlando Magic", "Boston Celtics", 1, "c", "n"],
["In which year did Vince Carter win the Slam Dunk Contest?", "2000", "1998", "2001", "1999", 2, "p", "o"],
["Who was the Raptors' first-ever draft pick, in 1995?", "Damon Stoudamire", "Marcus Camby", "Tracy McGrady", "Vince Carter", 3, "h", "o"],
["Kyle Lowry came to Toronto in a 2012 trade from which team?", "Houston Rockets", "Memphis Grizzlies", "Phoenix Suns", "Dallas Mavericks", 3, "p", "n"]
],
op: [
["Name the deepest bench guy you remember from the 2019 champion Raptors roster.", "c", "n", 2, "OG Anunoby*3|Chris Boucher*4|Lorenzo Brown*4|Marc Gasol*2|Danny Green*2|Serge Ibaka*2|Kawhi Leonard*1|Jeremy Lin*3|Kyle Lowry*1|Jordan Loyd*5|Patrick McCaw*4|Jodie Meeks*5|C.J. Miles~cj miles*4|Malcolm Miller*5|Greg Monroe*4|Eric Moreland*5|Norman Powell*3|Malachi Richardson*4|Pascal Siakam~spicy p*1|Jonas Valančiūnas~jonas valanciunas~jv*3|Fred VanVleet~fvv*2|Delon Wright*4"],
["Name a player who made an All-Star team as a Raptor.", "p", "o", 2, "Vince Carter~vinsanity*1|Antonio Davis*5|Chris Bosh*2|DeMar DeRozan*1|Kyle Lowry*1|Kawhi Leonard*2|Pascal Siakam*2|Fred VanVleet~fvv*3|Scottie Barnes*3|Brandon Ingram*3"],
["Name a Raptors head coach.", "i", "o", 3, "Brendan Malone*5|Darrell Walker*5|Butch Carter*4|Lenny Wilkens*4|Kevin O'Neill*5|Sam Mitchell*3|Jay Triano*4|Dwane Casey*2|Nick Nurse*1|Darko Rajaković~darko rajakovic~darko*2"],
["Name a Raptor who won Rookie of the Year.", "p", "o", 3, "Damon Stoudamire~mighty mouse*3|Vince Carter*1|Scottie Barnes*2"]
],
dp: [
["Which Raptors coach won Coach of the Year in 2018?", "i", "n", "Dwane Casey"],
["Which Raptor won Most Improved Player in 2019?", "p", "n", "Pascal Siakam"],
["Name a player Toronto sent to San Antonio in the 2018 Kawhi Leonard trade.", "h", "n", "DeMar DeRozan|Jakob Poeltl~jakob pöltl"]
]});

B("CHI", {
mc: [
["What was the Bulls' inaugural season?", "1966-67", "1970-71", "1961-62", "1968-69", 3, "h", "o"],
["In which season did the Bulls go 72-10?", "1995-96", "1996-97", "1991-92", "1997-98", 1, "i", "o"],
["Michael Jordan hit 'The Shot' over Craig Ehlo against which team?", "Cleveland Cavaliers", "New York Knicks", "Detroit Pistons", "Utah Jazz", 1, "c", "o"],
["In which year did Derrick Rose win MVP?", "2011", "2010", "2012", "2009", 1, "p", "n"],
["Who hit the title-clinching jumper off Jordan's pass in Game 6 of the 1997 Finals?", "Steve Kerr", "John Paxson", "Toni Kukoč", "Scottie Pippen", 2, "c", "o"],
["Who did the Bulls beat for their first title, in 1991?", "Los Angeles Lakers", "Portland Trail Blazers", "Phoenix Suns", "Utah Jazz", 2, "c", "o"]
],
op: [
["Go past the starters: name the least-remembered player you can from the 72-10 Bulls roster.", "c", "o", 2, "Randy Brown*4|Jud Buechler*4|Jason Caffey*5|James Edwards*5|Jack Haley*4|Ron Harper*2|Michael Jordan~mj*1|Steve Kerr*2|Toni Kukoč~toni kukoc*2|Luc Longley*3|Scottie Pippen*1|Dennis Rodman~the worm*1|John Salley*4|Dickey Simpkins*5|Bill Wennington*4"],
["Name a team the Bulls beat in the NBA Finals.", "c", "o", 2, "Los Angeles Lakers~lakers*2|Portland Trail Blazers~blazers~trail blazers*2|Phoenix Suns~suns*3|Seattle SuperSonics~sonics~supersonics*3|Utah Jazz~jazz*1"],
["Name a Bull who made an All-Star team since 2010.", "p", "n", 2, "Derrick Rose*1|Luol Deng*3|Joakim Noah*2|Jimmy Butler*2|Pau Gasol*4|Zach LaVine*1|DeMar DeRozan*2"],
["Name a Bull who won Defensive Player of the Year.", "i", "o", 3, "Michael Jordan*2|Joakim Noah*2"]
],
dp: [
["Who won Sixth Man of the Year for the 1996 Bulls?", "p", "o", "Toni Kukoč~toni kukoc"],
["Chicago got Scottie Pippen on 1987 draft night by trading Seattle the rights to which player?", "h", "o", "Olden Polynice"],
["Who coached the Bulls' six championship teams?", "i", "o", "Phil Jackson"]
]});

B("CLE", {
mc: [
["The 2016 Cavaliers came back from what Finals deficit?", "3-1", "3-0", "2-0", "3-2", 1, "c", "n"],
["In which year did the Cavs draft LeBron James No. 1 overall?", "2003", "2002", "2004", "2001", 1, "p", "o"],
["LeBron's chase-down 'Block' in Game 7 of the 2016 Finals was on which Warrior?", "Andre Iguodala", "Stephen Curry", "Klay Thompson", "Draymond Green", 1, "c", "n"],
["Who did the Cavaliers face in the 2007 Finals?", "San Antonio Spurs", "Detroit Pistons", "Boston Celtics", "Phoenix Suns", 2, "c", "o"],
["What was the Cavaliers' inaugural season?", "1970-71", "1966-67", "1974-75", "1968-69", 3, "h", "o"],
["Kyrie Irving was traded in 2017 to which team?", "Boston Celtics", "Brooklyn Nets", "New York Knicks", "Phoenix Suns", 1, "p", "n"]
],
op: [
["Dig deep: name the most obscure player you can from the 2016 champion Cavaliers roster.", "c", "n", 2, "Jared Cunningham*5|Matthew Dellavedova~delly*3|Channing Frye*3|Joe Harris*4|Kyrie Irving*1|LeBron James*1|Richard Jefferson*2|Dahntay Jones*4|James Jones*4|Sasha Kaun*5|Kevin Love*1|Jordan McRae*5|Timofey Mozgov*3|Iman Shumpert*2|J.R. Smith~jr smith*1|Tristan Thompson*2|Anderson Varejão~anderson varejao*3|Mo Williams*3"],
["Name a Cavalier who made an All-Star team since 2020.", "p", "n", 2, "Jarrett Allen*3|Darius Garland*2|Donovan Mitchell~spida*1|Evan Mobley*2"],
["Name a player whose number the Cavaliers have retired.", "h", "o", 4, "Bingo Smith~bobby smith*5|Austin Carr*3|Nate Thurmond*4|Larry Nance*3|Mark Price*2|Brad Daugherty*3|Zydrunas Ilgauskas~big z~ilgauskas*1"],
["Name a player the Cavaliers drafted No. 1 overall.", "h", "o", 3, "Austin Carr*4|Brad Daugherty*4|LeBron James*1|Kyrie Irving*1|Anthony Bennett*3|Andrew Wiggins*2"]
],
dp: [
["Who coached the 2016 champion Cavaliers?", "i", "n", "Tyronn Lue~ty lue"],
["Who hit the go-ahead three late in Game 7 of the 2016 Finals?", "c", "n", "Kyrie Irving"],
["Name a player Cleveland sent to Minnesota in the 2014 Kevin Love trade.", "h", "n", "Andrew Wiggins|Anthony Bennett"]
]});

B("DET", {
mc: [
["Before moving to Detroit in 1957, the Pistons played in which city?", "Fort Wayne", "Toledo", "Grand Rapids", "Indianapolis", 2, "h", "o"],
["Who did the Pistons beat in the 2004 Finals?", "Los Angeles Lakers", "San Antonio Spurs", "New Jersey Nets", "Sacramento Kings", 1, "c", "o"],
["In which years did the 'Bad Boys' win back-to-back titles?", "1989 and 1990", "1988 and 1989", "1990 and 1991", "1987 and 1988", 1, "c", "o"],
["Who was Finals MVP for Detroit in 2004?", "Chauncey Billups", "Ben Wallace", "Richard Hamilton", "Rasheed Wallace", 2, "c", "o"],
["With the No. 2 pick in 2003, ahead of Carmelo Anthony and Dwyane Wade, Detroit drafted...", "Darko Miličić", "Chris Kaman", "Mike Sweetney", "Jarvis Hayes", 2, "h", "o"],
["Isiah Thomas was taken with which pick in the 1981 draft?", "2nd", "1st", "3rd", "5th", 3, "p", "o"]
],
op: [
["Skip the stars. Name the most forgotten player you can from the 2004 champion Pistons roster.", "c", "o", 2, "Chucky Atkins*4|Chauncey Billups~mr big shot*1|Elden Campbell*3|Hubert Davis*4|Tremaine Fowlkes*5|Darvin Ham*4|Richard Hamilton~rip hamilton~rip*1|Lindsey Hunter*3|Mike James*4|Darko Miličić~darko milicic~darko*2|Mehmet Okur*3|Tayshaun Prince*1|Željko Rebrača*4|Bob Sura*4|Ben Wallace~big ben*1|Rasheed Wallace~sheed*1|Corliss Williamson*3"],
["Name the deepest bench guy you remember from the 1988-89 'Bad Boys' Pistons roster.", "c", "o", 3, "Mark Aguirre*4|Adrian Dantley*4|Darryl Dawkins*4|Fennis Dembo*4|Joe Dumars*2|James Edwards~buddha*5|Steve Harris*4|Vinnie Johnson~the microwave*3|Bill Laimbeer*1|John Long*4|Rick Mahorn*3|Pace Mannion*4|Dennis Rodman*2|Jim Rowinski*4|John Salley*4|Isiah Thomas~zeke*1|Micheal Williams*4"],
["Name a Piston who won Finals MVP.", "c", "o", 2, "Joe Dumars*2|Isiah Thomas*2|Chauncey Billups*1"],
["Name a Piston who made an All-Star team since 2010.", "p", "n", 2, "Andre Drummond*2|Blake Griffin*2|Cade Cunningham*1|Jalen Duren*2"]
],
dp: [
["Which Piston won Defensive Player of the Year four times?", "p", "o", "Ben Wallace"],
["Which Bad Boys guard was nicknamed 'The Microwave'?", "p", "o", "Vinnie Johnson"],
["Who coached the Bad Boys to their two titles?", "i", "o", "Chuck Daly"]
]});

B("IND", {
mc: [
["How many ABA championships did the Pacers win?", "3", "2", "1", "4", 3, "c", "o"],
["Reggie Miller's 8 points in 8.9 seconds came against which team?", "New York Knicks", "Chicago Bulls", "Boston Celtics", "Orlando Magic", 2, "c", "o"],
["Who did Indiana face in the 2000 Finals?", "Los Angeles Lakers", "San Antonio Spurs", "Portland Trail Blazers", "Utah Jazz", 1, "c", "o"],
["Who did the Pacers face in the 2025 Finals?", "Oklahoma City Thunder", "Denver Nuggets", "Minnesota Timberwolves", "Golden State Warriors", 1, "c", "n"],
["Who coached the 2000 Pacers to the Finals?", "Larry Bird", "Larry Brown", "Rick Carlisle", "Isiah Thomas", 2, "i", "o"],
["The 2004 'Malice at the Palace' took place against which team?", "Detroit Pistons", "Chicago Bulls", "Cleveland Cavaliers", "Milwaukee Bucks", 1, "h", "o"]
],
op: [
["Name a player whose number the Pacers have retired.", "h", "o", 3, "Reggie Miller*1|Mel Daniels*4|Roger Brown*4|George McGinnis*3|Bobby Leonard~slick leonard*5"],
["Go past the starters: name the least-remembered player you can from the 2024-25 Pacers roster (the Finals team).", "c", "n", 2, "Tony Bradley*5|Moses Brown*4|Thomas Bryant*4|RayJ Dennis*4|Enrique Freeman*5|Johnny Furphy*5|Tyrese Haliburton*1|Isaiah Jackson*4|Quenton Jackson*5|James Johnson*5|Bennedict Mathurin*2|T.J. McConnell~tj mcconnell*2|Andrew Nembhard*2|Aaron Nesmith*2|Tristen Newton*4|Jahlil Okafor*4|Ben Sheppard*4|Pascal Siakam*1|Obi Toppin*2|Myles Turner*1|Jarace Walker*4|James Wiseman*4"],
["Name a Pacer who made an All-Star team since 2010.", "p", "n", 2, "Roy Hibbert*3|Paul George~pg13*1|Victor Oladipo*2|Domantas Sabonis*3|Tyrese Haliburton*1|Pascal Siakam*2"],
["Name a Pacer who won Most Improved Player.", "i", "o", 4, "Jalen Rose*3|Jermaine O'Neal*3|Danny Granger*3|Paul George*2|Victor Oladipo*1"]
],
dp: [
["Who hit the game-winner in Game 1 of the 2025 Finals?", "c", "n", "Tyrese Haliburton"],
["Name a player Indiana received from OKC in the 2017 Paul George trade.", "h", "n", "Victor Oladipo|Domantas Sabonis"],
["Who was the starting center on the 2000 Finals Pacers?", "p", "o", "Rik Smits~dunking dutchman"]
]});

B("MIL", {
mc: [
["Which Hall of Fame guard teamed with Lew Alcindor to win the 1971 title?", "Oscar Robertson", "Jerry West", "John Havlicek", "Walt Frazier", 1, "c", "o"],
["Who did Milwaukee beat in the 2021 Finals?", "Phoenix Suns", "Golden State Warriors", "Los Angeles Lakers", "Utah Jazz", 1, "c", "n"],
["How many points did Giannis score in the 2021 title clincher?", "50", "40", "44", "52", 2, "c", "n"],
["Giannis Antetokounmpo was taken with which pick in 2013?", "15th", "9th", "12th", "20th", 3, "p", "n"],
["In which year was Kareem Abdul-Jabbar traded to the Lakers?", "1975", "1973", "1977", "1971", 3, "h", "o"],
["Who beat the Bucks in the 2001 Eastern Conference Finals?", "Philadelphia 76ers", "Charlotte Hornets", "Toronto Raptors", "New Jersey Nets", 3, "c", "o"]
],
op: [
["Dig deep: name the most obscure player you can from the 2021 champion Bucks roster.", "c", "n", 2, "Jaylen Adams*4|Giannis Antetokounmpo~giannis~greek freak*1|Thanasis Antetokounmpo~thanasis*3|D.J. Augustin~dj augustin*4|Elijah Bryant*5|Pat Connaughton*3|Torrey Craig*4|Mamadi Diakite*4|Donte DiVincenzo*3|Bryn Forbes*3|Jrue Holiday*1|Justin Jackson*4|Rodions Kurucs*4|Brook Lopez*1|Sam Merrill*5|Khris Middleton*1|Jordan Nwora*4|Bobby Portis*2|Jeff Teague*4|Axel Toupane*5|P.J. Tucker~pj tucker*2|D.J. Wilson*4"],
["Name a Buck who won NBA MVP.", "p", "o", 1, "Kareem Abdul-Jabbar~lew alcindor~kareem*2|Giannis Antetokounmpo~giannis*1"],
["Name a Bucks head coach.", "i", "o", 3, "Larry Costello*5|Don Nelson*3|Del Harris*4|Mike Dunleavy*4|Chris Ford*5|George Karl*3|Terry Porter*4|Larry Krystkowiak*5|Scott Skiles*3|Jim Boylan*5|Larry Drew*4|Jason Kidd*2|Joe Prunty*5|Mike Budenholzer*1|Adrian Griffin*2|Doc Rivers*1|Frank Hamblen*5|Terry Stotts*4|Taylor Jenkins*2"],
["Name one of the Bucks' 2001 'Big Three'.", "p", "o", 2, "Ray Allen*1|Glenn Robinson~big dog*2|Sam Cassell*2"]
],
dp: [
["Who coached the 1971 champion Bucks?", "i", "o", "Larry Costello"],
["Who did Milwaukee draft No. 1 overall in 1994?", "h", "o", "Glenn Robinson~big dog"],
["Which Buck won Most Improved Player in 2017?", "p", "n", "Giannis Antetokounmpo~giannis"]
]});

B("CHA", {
mc: [
["What was the Charlotte Hornets' first season?", "1988-89", "1990-91", "1986-87", "1995-96", 2, "h", "o"],
["What were Charlotte's NBA team called from 2004 to 2014?", "Bobcats", "Sting", "Knights", "Hornets", 1, "h", "n"],
["The original Charlotte Hornets franchise relocated in 2002 to which city?", "New Orleans", "Oklahoma City", "Memphis", "Vancouver", 1, "h", "o"],
["Larry Johnson went No. 1 overall to Charlotte in which draft?", "1991", "1992", "1990", "1989", 3, "p", "o"],
["Kemba Walker played college basketball at...", "UConn", "Kentucky", "Duke", "Kansas", 2, "p", "n"],
["In which season-ending year did LaMelo Ball win Rookie of the Year?", "2021", "2020", "2022", "2023", 2, "p", "n"]
],
op: [
["Name a player Charlotte (Hornets or Bobcats) drafted in the top 3.", "h", "o", 3, "Larry Johnson~grandmama~lj*1|Alonzo Mourning~zo*1|Baron Davis*3|Emeka Okafor*3|Adam Morrison*3|Michael Kidd-Gilchrist~mkg*3|LaMelo Ball*1|Brandon Miller*2"],
["Name a Charlotte player who made an All-Star team.", "p", "o", 2, "Larry Johnson*2|Alonzo Mourning*2|Glen Rice*3|Eddie Jones*4|Baron Davis*3|Gerald Wallace~crash*4|Kemba Walker*1|LaMelo Ball*1"],
["Name a Charlotte player who won Rookie of the Year.", "p", "o", 2, "Larry Johnson*2|Emeka Okafor*3|LaMelo Ball*1"],
["Name a player on the 1992-93 Hornets, the franchise's first playoff team.", "c", "o", 4, "Tony Bennett*4|Muggsy Bogues*2|Dell Curry*3|Kenny Gattison*4|Kendall Gill*4|Mike Gminski*4|Sidney Green*4|Tom Hammonds*4|Larry Johnson*1|Kevin Lynch*4|Alonzo Mourning*1|Johnny Newman*5|J.R. Reid*4|Lorenzo Williams*4|David Wingate*4"]
],
dp: [
["Charlotte drafted which future legend at No. 13 in 1996 and traded him for Vlade Divac?", "h", "o", "Kobe Bryant~kobe"],
["Who became Charlotte's majority owner in 2010?", "h", "n", "Michael Jordan~mj"],
["Who hit the buzzer-beater that won Charlotte's first playoff series, against Boston in 1993?", "c", "o", "Alonzo Mourning~zo"]
]});

B("MIA", {
mc: [
["What was the Heat's inaugural season?", "1988-89", "1990-91", "1986-87", "1992-93", 2, "h", "o"],
["In which year did Miami win its first championship?", "2006", "2004", "2008", "2012", 1, "c", "o"],
["Ray Allen's game-tying corner three in the 2013 Finals came against which team?", "San Antonio Spurs", "Oklahoma City Thunder", "Dallas Mavericks", "Indiana Pacers", 1, "c", "n"],
["As what seed did the 2023 Heat reach the Finals?", "8th", "7th", "6th", "5th", 2, "c", "n"],
["Who was Finals MVP in 2006?", "Dwyane Wade", "Shaquille O'Neal", "Alonzo Mourning", "Udonis Haslem", 1, "c", "o"],
["In which year did Pat Riley join the Heat?", "1995", "1991", "1999", "1993", 3, "i", "o"]
],
op: [
["Name a player whose number the Heat have retired.", "h", "o", 3, "Alonzo Mourning~zo*2|Tim Hardaway*3|Dwyane Wade~d wade~flash*1|Shaquille O'Neal~shaq*2|Chris Bosh*2|Udonis Haslem~ud*2|Michael Jordan*5|Dan Marino*5"],
["Skip the stars. Name the most forgotten player you can from the 2013 champion Heat roster.", "c", "n", 2, "Ray Allen*1|Chris Andersen~birdman*2|Joel Anthony*4|Shane Battier*2|Chris Bosh*1|Mario Chalmers*2|Norris Cole*3|Josh Harrellson*4|Terrel Harris*5|Udonis Haslem*2|Juwan Howard*4|LeBron James*1|James Jones*4|Rashard Lewis*3|Mike Miller*3|Dexter Pittman*5|Jarvis Varnado*5|Dwyane Wade*1"],
["Name a Heat head coach.", "i", "o", 3, "Ron Rothstein*5|Kevin Loughery*4|Alvin Gentry*5|Pat Riley*1|Stan Van Gundy*3|Erik Spoelstra~spo*1"],
["Name the deepest bench guy you remember from the 2006 champion Heat roster.", "c", "o", 3, "Derek Anderson*4|Shandon Anderson*5|Earl Barron*4|Michael Doleac*5|Gerald Fitch*4|Udonis Haslem*2|Jason Kapono*4|Alonzo Mourning~zo*2|Shaquille O'Neal~shaq*1|Gary Payton~the glove*2|James Posey*3|Wayne Simien*5|Dwyane Wade*1|Antoine Walker*2|Matt Walsh*4|Jason Williams~white chocolate*2|Dorell Wright*4"]
],
dp: [
["Which Heat guard won Sixth Man of the Year in 2022?", "p", "n", "Tyler Herro"],
["Who went to Philadelphia in the 2019 sign-and-trade that brought Jimmy Butler to Miami?", "h", "n", "Josh Richardson"],
["Who coached Miami to its first title in 2006?", "i", "o", "Pat Riley"]
]});

B("ORL", {
mc: [
["In which year did Orlando draft Shaquille O'Neal No. 1 overall?", "1992", "1991", "1993", "1990", 1, "p", "o"],
["Who did the Magic face in the 1995 Finals?", "Houston Rockets", "Chicago Bulls", "San Antonio Spurs", "Utah Jazz", 1, "c", "o"],
["Who did the Magic face in the 2009 Finals?", "Los Angeles Lakers", "Boston Celtics", "San Antonio Spurs", "Denver Nuggets", 1, "c", "o"],
["Orlando acquired Penny Hardaway on 1993 draft night by trading away which No. 1 pick?", "Chris Webber", "Shawn Bradley", "Jamal Mashburn", "Isaiah Rider", 3, "p", "o"],
["How many Defensive Player of the Year awards did Dwight Howard win in Orlando?", "3", "2", "1", "4", 3, "i", "o"],
["In which year did Orlando draft Paolo Banchero No. 1 overall?", "2022", "2021", "2023", "2020", 1, "p", "n"]
],
op: [
["Go past the starters: name the least-remembered player you can from the 2008-09 Magic roster (the Finals team).", "c", "o", 3, "Rafer Alston~skip to my lou*3|Tony Battie*4|Keith Bogans*5|Brian Cook*5|Adonal Foyle*5|Marcin Gortat*3|Dwight Howard~superman*1|Anthony Johnson*4|Courtney Lee*3|Rashard Lewis*2|Tyronn Lue*4|Jameer Nelson*2|Mickaël Piétrus~mickael pietrus*3|J.J. Redick~jj redick*3|Jeremy Richardson*4|Hedo Türkoğlu~hedo turkoglu~hedo*1"],
["Name a player who made an All-Star team as a member of the Magic.", "p", "o", 2, "Shaquille O'Neal~shaq*1|Penny Hardaway~anfernee hardaway*1|Grant Hill*3|Tracy McGrady~t-mac~tmac*1|Dwight Howard*1|Jameer Nelson*4|Rashard Lewis*4|Nikola Vučević~nikola vucevic~vooch*3|Paolo Banchero*2"],
["Name a player the Magic drafted No. 1 overall.", "h", "o", 2, "Shaquille O'Neal*1|Chris Webber*3|Dwight Howard*1|Paolo Banchero*1"],
["Name a Magic head coach.", "i", "o", 3, "Matt Guokas*5|Brian Hill*3|Chuck Daly*4|Doc Rivers*2|Johnny Davis*5|Stan Van Gundy*1|Jacque Vaughn*4|James Borrego*5|Scott Skiles*4|Frank Vogel*3|Steve Clifford*3|Jamahl Mosley*2|Richie Adubato*5|Chris Jent*5|Sean Sweeney*2"]
],
dp: [
["Who coached the 2009 Magic to the Finals?", "i", "o", "Stan Van Gundy"],
["Which Magic guard missed four straight free throws late in Game 1 of the 1995 Finals?", "c", "o", "Nick Anderson"],
["Who did Orlando beat in the 2009 Eastern Conference Finals?", "c", "o", "Cleveland Cavaliers~cavaliers~cavs~cleveland"]
]});

B("WAS", {
mc: [
["In which year did the Bullets win the franchise's only title?", "1978", "1971", "1975", "1979", 2, "c", "o"],
["The team played as the Bullets until which year?", "1997", "1993", "2001", "1990", 3, "h", "o"],
["What was Gilbert Arenas' best-known nickname?", "Agent Zero", "Zeke", "The Answer", "Big Shot Rob", 1, "p", "o"],
["How many seasons did Michael Jordan play for Washington?", "2", "1", "3", "4", 2, "p", "o"],
["Who was Finals MVP for the 1978 Bullets?", "Wes Unseld", "Elvin Hayes", "Bob Dandridge", "Kevin Grevey", 3, "c", "o"],
["In which year did Washington draft John Wall No. 1 overall?", "2010", "2009", "2011", "2012", 1, "p", "n"]
],
op: [
["Name a player whose number the franchise has retired.", "h", "o", 3, "Earl Monroe~the pearl*3|Wes Unseld*1|Elvin Hayes~the big e*1|Gus Johnson*4|Phil Chenier*4"],
["Name a Wizard who made an All-Star team since 2000.", "p", "o", 2, "Michael Jordan*3|Gilbert Arenas*1|Antawn Jamison*3|Caron Butler*3|John Wall*1|Bradley Beal*1"],
["Dig deep: name the most obscure player you can from the 2016-17 Wizards roster.", "c", "n", 2, "Bradley Beal*1|Bojan Bogdanović~bojan bogdanovic*3|Trey Burke*4|Marcin Gortat*2|Danuel House Jr.*4|Brandon Jennings*4|Sheldon Mac*4|Ian Mahinmi*4|Chris McCullough*4|Markieff Morris*2|Andrew Nicholson*5|Daniel Ochefu*4|Kelly Oubre Jr.~kelly oubre*3|Otto Porter Jr.*2|Tomáš Satoranský~tomas satoransky~sato*4|Jason Smith*4|Marcus Thornton*5|John Wall*1"],
["Name a player the franchise drafted No. 1 overall.", "h", "o", 4, "Walt Bellamy*5|Kwame Brown*2|John Wall*1|AJ Dybantsa*1"]
],
dp: [
["Name a player Washington got from Sacramento for Chris Webber in 1998.", "h", "o", "Mitch Richmond|Otis Thorpe"],
["Who coached the 1978 champion Bullets?", "i", "o", "Dick Motta"],
["Which Bullet won both MVP and Rookie of the Year in the same season?", "p", "o", "Wes Unseld"]
]});

B("DEN", {
mc: [
["Who did Denver beat for its first NBA title in 2023?", "Miami Heat", "Boston Celtics", "Golden State Warriors", "Phoenix Suns", 1, "c", "n"],
["Nikola Jokić was drafted with which overall pick?", "41st", "31st", "51st", "15th", 3, "p", "n"],
["As a No. 8 seed in 1994, Denver upset which top seed?", "Seattle SuperSonics", "Utah Jazz", "San Antonio Spurs", "Houston Rockets", 2, "c", "o"],
["Which ABA-era Nuggets star was nicknamed 'Skywalker'?", "David Thompson", "Dan Issel", "Bobby Jones", "Spencer Haywood", 2, "p", "o"],
["Who coached the 2023 champion Nuggets?", "Michael Malone", "George Karl", "Brian Shaw", "Doug Moe", 1, "i", "n"],
["Carmelo Anthony was taken with which pick in 2003?", "3rd", "1st", "2nd", "5th", 2, "p", "o"]
],
op: [
["Skip the stars. Name the most forgotten player you can from the 2023 champion Nuggets roster.", "c", "n", 1, "Christian Braun*3|Bruce Brown*2|Thomas Bryant*4|Kentavious Caldwell-Pope~kcp*1|Vlatko Čančar~vlatko cancar*5|Aaron Gordon*1|Jeff Green*3|Bones Hyland*4|Reggie Jackson*3|Nikola Jokić~nikola jokic~joker~jokic*1|DeAndre Jordan*3|Jamal Murray*1|Zeke Nnaji*4|Michael Porter Jr.~mpj~michael porter*1|Davon Reed*4|Ish Smith*4|Peyton Watson*4|Jack White*5"],
["Name a person whose number the Nuggets have retired.", "h", "o", 4, "Alex English*2|Dan Issel*3|David Thompson*3|Byron Beck*5|Dikembe Mutombo*2|Fat Lever~lafayette lever*4|Doug Moe*5"],
["Name a Nugget who made an All-Star team since 2005.", "p", "o", 2, "Carmelo Anthony~melo*1|Allen Iverson*3|Chauncey Billups*3|Nikola Jokić~nikola jokic*1|Jamal Murray*2"],
["Name a Nuggets head coach since 2000.", "i", "n", 3, "Dan Issel*4|Mike Evans*5|Jeff Bzdelik*4|Michael Cooper*5|George Karl*1|Brian Shaw*3|Melvin Hunt*5|Michael Malone*1|David Adelman*2"]
],
dp: [
["Name a player Denver received in the 2011 Carmelo Anthony trade.", "h", "n", "Danilo Gallinari~gallo|Wilson Chandler|Raymond Felton|Timofey Mozgov|Kosta Koufos"],
["Which Nugget lay on the floor clutching the ball after the 1994 upset of Seattle?", "c", "o", "Dikembe Mutombo~mutombo"],
["Who did Denver take at No. 7 in the 2016 draft?", "p", "n", "Jamal Murray"]
]});

B("MIN", {
mc: [
["Kevin Garnett was taken with which pick in 1995, straight from high school?", "5th", "1st", "3rd", "10th", 3, "p", "o"],
["Which team ended Minnesota's 2004 run in the Western Conference Finals?", "Los Angeles Lakers", "San Antonio Spurs", "Sacramento Kings", "Dallas Mavericks", 2, "c", "o"],
["In which year did Minnesota draft Anthony Edwards No. 1 overall?", "2020", "2019", "2021", "2018", 1, "p", "n"],
["What was the Timberwolves' inaugural season?", "1989-90", "1987-88", "1991-92", "1995-96", 2, "h", "o"],
["Which team beat Minnesota in the 2024 Western Conference Finals?", "Dallas Mavericks", "Denver Nuggets", "Oklahoma City Thunder", "Phoenix Suns", 2, "c", "n"],
["Karl-Anthony Towns was traded in 2024 to which team?", "New York Knicks", "Miami Heat", "Golden State Warriors", "Charlotte Hornets", 1, "p", "n"]
],
op: [
["Name a player who made an All-Star team as a Timberwolf.", "p", "o", 2, "Tom Gugliotta~googs*4|Kevin Garnett~kg*1|Wally Szczerbiak*4|Sam Cassell*3|Kevin Love*2|Karl-Anthony Towns~kat*1|Jimmy Butler*3|Anthony Edwards~ant~ant-man*1"],
["Name the deepest bench guy you remember from the 2023-24 Timberwolves roster.", "c", "n", 2, "Nickeil Alexander-Walker~naw*3|Kyle Anderson~slo mo*3|Troy Brown Jr.~troy brown*4|Mike Conley*1|Anthony Edwards~ant*1|Luka Garza*5|Rudy Gobert*1|Justin Jackson*4|Jaden McDaniels*2|Jordan McLaughlin*4|Leonard Miller*5|Shake Milton*4|Josh Minott*5|Wendell Moore Jr.*5|Monte Morris*4|Daishen Nix*4|Naz Reid*2|Karl-Anthony Towns~kat*1|T.J. Warren*4"],
["Name a Timberwolves head coach.", "i", "o", 3, "Bill Musselman*5|Jimmy Rodgers*5|Sidney Lowe*4|Bill Blair*5|Flip Saunders*1|Kevin McHale*3|Dwane Casey*3|Randy Wittman*4|Kurt Rambis*4|Rick Adelman*3|Sam Mitchell*4|Tom Thibodeau*2|Ryan Saunders*3|Chris Finch*1"]
,
["Name a player Minnesota received from Boston in the 2007 Kevin Garnett trade.", "h", "o", 4, "Al Jefferson*1|Ryan Gomes*4|Gerald Green*3|Sebastian Telfair*3|Theo Ratliff*4"]
],
dp: [
["On 1996 draft night Minnesota took which future Hall of Famer at No. 4 and dealt him for Stephon Marbury?", "h", "o", "Ray Allen"],
["Which Timberwolf won Sixth Man of the Year in 2024?", "p", "n", "Naz Reid"],
["Which Timberwolf won Rookie of the Year in 2016?", "p", "n", "Karl-Anthony Towns~kat"]
]});

B("OKC", {
mc: [
["Before moving to Oklahoma City in 2008, the franchise was the...", "Seattle SuperSonics", "Vancouver Grizzlies", "Kansas City Kings", "San Diego Clippers", 1, "h", "o"],
["Who did OKC beat in the 2025 Finals?", "Indiana Pacers", "Boston Celtics", "New York Knicks", "Cleveland Cavaliers", 1, "c", "n"],
["Who beat the Thunder in the 2012 Finals?", "Miami Heat", "San Antonio Spurs", "Dallas Mavericks", "Boston Celtics", 1, "c", "n"],
["In which season-ending year did Russell Westbrook win MVP?", "2017", "2016", "2018", "2019", 2, "p", "n"],
["The SuperSonics won the 1979 title against which team?", "Washington Bullets", "Boston Celtics", "Philadelphia 76ers", "Los Angeles Lakers", 3, "c", "o"],
["OKC acquired Shai Gilgeous-Alexander in 2019 by trading which star?", "Paul George", "Russell Westbrook", "Chris Paul", "Jerami Grant", 2, "p", "n"]
],
op: [
["Go past the starters: name the least-remembered player you can from the 2025 champion Thunder roster.", "c", "n", 1, "Branden Carlson*5|Alex Caruso*2|Ousmane Dieng*5|Luguentz Dort~lu dort*1|Alex Ducas*4|Adam Flagler*5|Shai Gilgeous-Alexander~sga~shai*1|Isaiah Hartenstein*2|Chet Holmgren*1|Isaiah Joe*3|Dillon Jones*5|Malevy Leons*4|Ajay Mitchell*4|Alex Reese*4|Cason Wallace*3|Aaron Wiggins*3|Jalen Williams~j dub*1|Jaylin Williams*4|Kenrich Williams*4"],
["Name a player who won MVP for the franchise (Seattle or OKC).", "p", "n", 1, "Kevin Durant~kd*1|Russell Westbrook~russ*1|Shai Gilgeous-Alexander~sga*1"],
["Name a player whose number the Sonics/Thunder franchise has retired.", "h", "o", 4, "Fred Brown~downtown freddie brown*4|Jack Sikma*3|Nate McMillan*4|Gus Williams*3|Spencer Haywood*3|Lenny Wilkens*2|Nick Collison*2"],
["Name a head coach of the Thunder.", "i", "n", 2, "P.J. Carlesimo~pj carlesimo*5|Scott Brooks*2|Billy Donovan*2|Mark Daigneault*1"]
],
dp: [
["Name a player OKC received from Houston in the 2012 James Harden trade.", "h", "n", "Kevin Martin|Jeremy Lamb"],
["Who was Finals MVP for the 1979 SuperSonics?", "c", "o", "Dennis Johnson~dj"],
["Seattle drafted Kevin Durant with which overall pick in 2007?", "p", "o", "2~2nd~second~no 2~number 2"]
]});

B("POR", {
mc: [
["In which year did Portland win its only championship?", "1977", "1990", "1992", "1975", 1, "c", "o"],
["Who did the Blazers beat in the 1977 Finals?", "Philadelphia 76ers", "Boston Celtics", "Los Angeles Lakers", "Washington Bullets", 2, "c", "o"],
["In the 1984 draft, Portland took Sam Bowie one pick before which player?", "Michael Jordan", "Hakeem Olajuwon", "Charles Barkley", "John Stockton", 1, "h", "o"],
["Damian Lillard's 2019 series-ending buzzer-beater came against which team?", "Oklahoma City Thunder", "Denver Nuggets", "Houston Rockets", "Utah Jazz", 1, "c", "n"],
["Clyde Drexler was traded in 1995 to which team?", "Houston Rockets", "Dallas Mavericks", "Los Angeles Lakers", "Denver Nuggets", 2, "p", "o"],
["Who was Finals MVP for the 1977 Blazers?", "Bill Walton", "Maurice Lucas", "Lionel Hollins", "Bob Gross", 2, "c", "o"]
],
op: [
["Dig deep: name the most obscure player you can from the 1977 champion Blazers roster.", "c", "o", 4, "Corky Calhoun*5|Johnny Davis*4|Herm Gilliam*5|Bob Gross*3|Lionel Hollins*2|Robin Jones*5|Maurice Lucas*1|Clyde Mayes*4|Lloyd Neal*4|Larry Steele*4|Dave Twardzik*3|Wally Walker*5|Bill Walton*1"],
["Name a Blazer who made an All-Star team since 2005.", "p", "o", 1, "Brandon Roy~b roy*2|LaMarcus Aldridge~lma*2|Damian Lillard~dame*1|Deni Avdija*3"],
["Skip the stars. Name the most forgotten player you can from Portland's 1990 or 1992 Finals roster.", "c", "o", 3, "Alaa Abdelnaby*4|Danny Ainge*3|Mark Bryant*4|Wayne Cooper*5|Clyde Drexler~the glide*1|Kevin Duckworth*2|Byron Irvin*4|Nate Johnston*4|Jerome Kersey*2|Robert Pack*4|Drazen Petrovic~dražen petrović*3|Terry Porter*1|Robert Reid*4|Clifford Robinson*4|Lamont Strothers*4|Ennis Whatley*4|Buck Williams*2|Danny Young*5"],
["Name a player Portland drafted No. 1 overall.", "h", "o", 3, "Bill Walton*2|LaRue Martin*4|Mychal Thompson*4|Greg Oden*1"]
],
dp: [
["Who coached the 1977 champion Blazers?", "i", "o", "Jack Ramsay~dr jack"],
["Which Blazer won Rookie of the Year in 2007?", "p", "o", "Brandon Roy"],
["Who went No. 2 in 2007, one pick after Portland took Greg Oden?", "h", "o", "Kevin Durant~kd"]
]});

B("UTA", {
mc: [
["Before Utah, the Jazz franchise began in which city?", "New Orleans", "Las Vegas", "Kansas City", "Memphis", 1, "h", "o"],
["Who beat the Jazz in the 1997 and 1998 Finals?", "Chicago Bulls", "Houston Rockets", "Los Angeles Lakers", "Seattle SuperSonics", 1, "c", "o"],
["John Stockton holds the NBA career record for assists and...", "Steals", "Blocks", "Free throws made", "Games played", 2, "i", "o"],
["What was Karl Malone's nickname?", "The Mailman", "The Big O", "The Admiral", "The Round Mound", 1, "p", "o"],
["Who coached the Jazz for 23 seasons?", "Jerry Sloan", "Frank Layden", "Tyrone Corbin", "Quin Snyder", 1, "i", "o"],
["Which team drafted Donovan Mitchell in 2017 before trading his rights to Utah?", "Denver Nuggets", "Los Angeles Lakers", "Charlotte Hornets", "Sacramento Kings", 3, "p", "n"]
],
op: [
["Name a person whose number the Jazz have retired.", "h", "o", 3, "Pete Maravich~pistol pete*3|Darrell Griffith~dr dunkenstein*4|Mark Eaton*3|John Stockton*1|Karl Malone*1|Adrian Dantley*3|Jeff Hornacek*3|Larry H. Miller~larry miller*5|Frank Layden*5|Jerry Sloan*3|Hot Rod Hundley~rod hundley*5"],
["Name the deepest bench guy you remember from the 1997-98 Jazz roster (the Finals team).", "c", "o", 3, "Shandon Anderson*3|Antoine Carr*3|William Cunningham*4|Howard Eisley*3|Greg Foster*4|Jeff Hornacek*2|Troy Hudson*4|Adam Keefe*4|Karl Malone*1|Chris Morris*4|Greg Ostertag*3|Bryon Russell*2|John Stockton*1|Jacque Vaughn*4"],
["Name a Jazz player who made an All-Star team since 2010.", "p", "n", 2, "Deron Williams*3|Gordon Hayward*2|Rudy Gobert~stifle tower*1|Donovan Mitchell*1|Mike Conley*3|Lauri Markkanen*2"],
["Name a Jazz player who won Defensive Player of the Year.", "i", "o", 3, "Mark Eaton*3|Rudy Gobert*1"]
],
dp: [
["Michael Jordan's final shot of the 1998 Finals came over which Jazz defender?", "c", "o", "Bryon Russell"],
["Which Jazz center won Defensive Player of the Year in 1985 and 1989?", "p", "o", "Mark Eaton"],
["Which team acquired Donovan Mitchell from Utah in 2022?", "h", "n", "Cleveland Cavaliers~cavaliers~cavs~cleveland"]
]});

B("GSW", {
mc: [
["Before moving west in 1962, the Warriors played in which city?", "Philadelphia", "Baltimore", "Chicago", "Seattle", 1, "h", "o"],
["Wilt Chamberlain's 100-point game came against which team?", "New York Knicks", "Boston Celtics", "Los Angeles Lakers", "Detroit Pistons", 2, "i", "o"],
["In which season did the Warriors go 73-9?", "2015-16", "2016-17", "2014-15", "2017-18", 1, "i", "n"],
["The 2007 'We Believe' Warriors upset which No. 1 seed?", "Dallas Mavericks", "San Antonio Spurs", "Phoenix Suns", "Utah Jazz", 2, "c", "o"],
["In which year was Rick Barry named Finals MVP?", "1975", "1974", "1976", "1972", 3, "c", "o"],
["Who did Golden State beat in the 2022 Finals?", "Boston Celtics", "Miami Heat", "Milwaukee Bucks", "Toronto Raptors", 1, "c", "n"],
["Which player was NOT part of 'Run TMC'?", "Šarūnas Marčiulionis", "Tim Hardaway", "Mitch Richmond", "Chris Mullin", 3, "p", "o"]
],
op: [
["Name a Warrior who won NBA MVP.", "p", "o", 1, "Stephen Curry~steph curry~steph*1|Wilt Chamberlain~wilt*4"],
["Name a Warrior who won Finals MVP.", "c", "o", 2, "Rick Barry*4|Andre Iguodala~iggy*2|Kevin Durant~kd*1|Stephen Curry~steph*1"],
["Go past the starters: name the least-remembered player you can from the 2015 champion Warriors roster.", "c", "n", 2, "Leandro Barbosa*3|Harrison Barnes*2|Andrew Bogut*2|Stephen Curry~steph*1|Festus Ezeli*3|Draymond Green*1|Justin Holiday*4|Andre Iguodala~iggy*1|Ognjen Kuzmić~ognjen kuzmic*5|David Lee*3|Shaun Livingston*2|James Michael McAdoo*5|Brandon Rush*4|Marreese Speights~mo buckets*3|Klay Thompson*1"],
["Name a member of the 2016-17 'Hamptons Five' lineup.", "p", "n", 1, "Stephen Curry*1|Klay Thompson*1|Kevin Durant~kd*1|Draymond Green*1|Andre Iguodala~iggy*2"],
["Name a Warriors head coach since 2000.", "i", "n", 3, "Dave Cowens*5|Brian Winters*5|Eric Musselman*4|Mike Montgomery*4|Don Nelson~nellie*2|Keith Smart*3|Mark Jackson*2|Steve Kerr*1|P.J. Carlesimo*4|Garry St. Jean*5"],
["Name a player Golden State took in the first round from 2009 to 2012.", "p", "n", 3, "Stephen Curry*1|Ekpe Udoh*4|Klay Thompson*1|Harrison Barnes*2|Festus Ezeli*4"]
],
dp: [
["Draymond Green was taken with which overall pick in 2012?", "p", "n", "35~35th~thirty five~thirty-fifth~no 35"],
["Name a player Golden State sent to Milwaukee in the 2012 trade for Andrew Bogut.", "h", "n", "Monta Ellis|Ekpe Udoh|Kwame Brown"],
["Who coached the 2007 'We Believe' Warriors?", "i", "o", "Don Nelson~nellie"],
["Who did Golden State take No. 1 overall in 1995?", "h", "o", "Joe Smith"]
]});

B("LAC", {
mc: [
["The Clippers franchise began in 1970 as the...", "Buffalo Braves", "Vancouver Grizzlies", "San Diego Rockets", "Kansas City Kings", 3, "h", "o"],
["Who was the point guard of 'Lob City'?", "Chris Paul", "Eric Bledsoe", "Jamal Crawford", "Mo Williams", 1, "p", "n"],
["What is the name of the Clippers' arena that opened in 2024?", "Intuit Dome", "Crypto.com Arena", "Kia Forum", "Chase Center", 1, "h", "n"],
["Which team beat the Clippers in their first conference finals, in 2021?", "Phoenix Suns", "Utah Jazz", "Denver Nuggets", "Dallas Mavericks", 2, "c", "n"],
["In which year did the Clippers draft Blake Griffin No. 1 overall?", "2009", "2008", "2010", "2007", 1, "p", "o"],
["Who bought the Clippers in 2014?", "Steve Ballmer", "Mark Cuban", "Joe Lacob", "Robert Pera", 1, "h", "n"]
],
op: [
["Dig deep: name the most obscure player you can from the 2013-14 'Lob City' Clippers roster.", "p", "n", 2, "Matt Barnes*2|Reggie Bullock*5|Darren Collison*3|Jamal Crawford*2|Glen Davis~big baby*3|Jared Dudley*3|Danny Granger*3|Willie Green*4|Blake Griffin*1|Ryan Hollins*4|Stephen Jackson*4|Antawn Jamison*4|DeAndre Jordan*1|Darius Morris*4|Byron Mullens*5|Chris Paul~cp3*1|J.J. Redick~jj redick*2|Hedo Türkoğlu~hedo turkoglu*4|Sasha Vujačić*4|Maalik Wayns*4"],
["Name a Clipper who won Sixth Man of the Year.", "i", "n", 2, "Jamal Crawford*1|Lou Williams*1|Montrezl Harrell*3"],
["Name a Clipper who made an All-Star team since 2000.", "p", "n", 2, "Elton Brand*3|Chris Kaman*4|Blake Griffin*1|Chris Paul*1|DeAndre Jordan*3|Kawhi Leonard*1|Paul George*2|James Harden*2"]
,
["Name a Clippers head coach since 2010.", "i", "n", 2, "Vinny Del Negro*3|Doc Rivers*1|Tyronn Lue~ty lue*1|Kim Hughes*5|Mike Dunleavy*4"]
],
dp: [
["Name a player the Clippers sent to OKC in the 2019 Paul George trade.", "h", "n", "Shai Gilgeous-Alexander~sga|Danilo Gallinari~gallo"],
["Which Buffalo Brave won MVP in 1975?", "p", "o", "Bob McAdoo"],
["Which team came back from 3-1 down to beat the Clippers in the 2015 playoffs?", "c", "n", "Houston Rockets~rockets~houston"]
]});

B("LAL", {
mc: [
["Before moving to Los Angeles in 1960, the Lakers played in...", "Minneapolis", "Milwaukee", "Detroit", "Rochester", 1, "h", "o"],
["Kobe Bryant's 81-point game came against which team?", "Toronto Raptors", "New York Knicks", "Phoenix Suns", "Dallas Mavericks", 2, "i", "o"],
["Rookie Magic Johnson filled in for Kareem at which position in Game 6 of the 1980 Finals?", "Center", "Power forward", "Small forward", "Shooting guard", 3, "c", "o"],
["Who did the Lakers beat in the 2020 bubble Finals?", "Miami Heat", "Boston Celtics", "Denver Nuggets", "Toronto Raptors", 1, "c", "n"],
["In which season did the Lakers win 33 straight games?", "1971-72", "1985-86", "1999-00", "1964-65", 3, "i", "o"],
["Which team drafted Kobe Bryant in 1996?", "Charlotte Hornets", "Los Angeles Clippers", "New Jersey Nets", "Boston Celtics", 3, "p", "o"]
],
op: [
["Name a Laker who won NBA MVP.", "p", "o", 1, "Kareem Abdul-Jabbar~kareem*2|Magic Johnson~earvin johnson~magic*1|Shaquille O'Neal~shaq*2|Kobe Bryant~kobe*1"],
["Name a Laker who won Finals MVP.", "c", "o", 2, "Jerry West~the logo*3|Wilt Chamberlain~wilt*3|Magic Johnson*1|Kareem Abdul-Jabbar*2|James Worthy~big game james*3|Shaquille O'Neal~shaq*1|Kobe Bryant~kobe*1|LeBron James~lebron*1"],
["Name a head coach who won a championship with the Lakers.", "i", "o", 3, "John Kundla*5|Bill Sharman*4|Paul Westhead*4|Pat Riley*1|Phil Jackson*1|Frank Vogel*2"],
["Skip the stars. Name the most forgotten player you can from the 1987 champion Lakers roster.", "c", "o", 3, "Kareem Abdul-Jabbar*1|Adrian Branch*5|Frank Brickowski*5|Michael Cooper*2|A.C. Green~ac green*2|Magic Johnson*1|Wes Matthews*5|Kurt Rambis*3|Byron Scott*2|Mike Smrek*5|Billy Thompson*4|Mychal Thompson*3|James Worthy*1"],
["Name a player the Lakers sent to New Orleans in the 2019 Anthony Davis trade.", "h", "n", 3, "Lonzo Ball*1|Brandon Ingram*1|Josh Hart*3"]
],
dp: [
["Who hit the 0.4-second shot to beat the Spurs in the 2004 playoffs?", "c", "o", "Derek Fisher~fish"],
["Which Laker hit the late three in Game 7 of the 2010 Finals?", "c", "n", "Ron Artest~metta world peace~metta sandiford-artest~artest~metta"],
["Who coached the 1980 champion Lakers after Jack McKinney's bike accident?", "i", "o", "Paul Westhead"]
]});

B("PHX", {
mc: [
["Phoenix lost the 1969 coin flip to Milwaukee for the rights to which player?", "Lew Alcindor", "Pete Maravich", "Bob Lanier", "Wes Unseld", 2, "h", "o"],
["Phoenix lost the famous triple-overtime Game 5 of the 1976 Finals to which team?", "Boston Celtics", "Golden State Warriors", "Philadelphia 76ers", "Washington Bullets", 2, "c", "o"],
["In which year did Charles Barkley win MVP with the Suns?", "1993", "1992", "1994", "1995", 2, "p", "o"],
["How many MVPs did Steve Nash win in Phoenix?", "2", "1", "3", "0", 1, "p", "o"],
["Who beat the Suns in the 2021 Finals?", "Milwaukee Bucks", "Atlanta Hawks", "Boston Celtics", "Miami Heat", 1, "c", "n"],
["Who coached the 'Seven Seconds or Less' Suns?", "Mike D'Antoni", "Alvin Gentry", "Paul Westphal", "Frank Johnson", 1, "i", "o"]
],
op: [
["Name the deepest bench guy you remember from the 2020-21 Suns roster (the Finals team).", "c", "n", 2, "Ty-Shon Alexander*5|Deandre Ayton*1|Devin Booker~book*1|Mikal Bridges*1|Jevon Carter*4|Torrey Craig*4|Jae Crowder*2|Langston Galloway*5|Cameron Johnson~cam johnson*2|Damian Jones*4|Frank Kaminsky*4|E'Twaun Moore*4|Abdel Nader*4|Chris Paul~cp3*1|Cameron Payne*3|Dario Šarić~dario saric*3|Jalen Smith*4"],
["Go past the starters: name the least-remembered player you can from the 1992-93 Suns roster (Barkley's MVP year).", "c", "o", 4, "Danny Ainge*2|Charles Barkley*1|Cedric Ceballos*3|Tom Chambers*2|Richard Dumas*4|Frank Johnson*4|Kevin Johnson~kj*1|Tim Kempton*4|Negele Knight*5|Dan Majerle~thunder dan*2|Oliver Miller*3|Jerrod Mustaf*5|Kurt Rambis*4|Alex Stivrins*4|Mark West*3"],
["Name a player from the 2005-07 'Seven Seconds or Less' Suns.", "p", "o", 2, "Steve Nash*1|Amar'e Stoudemire~amare stoudemire*1|Shawn Marion~the matrix*2|Joe Johnson*3|Raja Bell*3|Leandro Barbosa*3|Boris Diaw*3|Quentin Richardson*4"]
,
["Name a Sun who made an All-Star team since 2015.", "p", "n", 1, "Devin Booker*1|Chris Paul*2|Kevin Durant~kd*2"]
],
dp: [
["Which Sun won Sixth Man of the Year in 2007?", "p", "o", "Leandro Barbosa~the brazilian blur"],
["Who coached the Suns to the 2021 Finals?", "i", "n", "Monty Williams"],
["Whose turnaround jumper forced a third overtime in Game 5 of the 1976 Finals?", "c", "o", "Garfield Heard"]
]});

B("SAC", {
mc: [
["The Kings franchise won its only title in 1951 as the...", "Rochester Royals", "Cincinnati Royals", "Kansas City Kings", "Omaha Kings", 3, "c", "o"],
["Which team beat the Kings in the 2002 Western Conference Finals?", "Los Angeles Lakers", "San Antonio Spurs", "Dallas Mavericks", "Portland Trail Blazers", 1, "c", "o"],
["One pick before Luka Dončić in 2018, Sacramento drafted...", "Marvin Bagley III", "De'Aaron Fox", "Deandre Ayton", "Jaren Jackson Jr.", 2, "h", "n"],
["How many straight seasons did the Kings miss the playoffs before 2023?", "16", "12", "14", "18", 3, "h", "n"],
["What do the Kings light after every home win?", "A purple laser beam", "A bonfire", "A golden crown", "A scoreboard sign", 1, "h", "n"],
["For which city's Royals did Oscar Robertson play?", "Cincinnati", "Rochester", "Kansas City", "Omaha", 2, "p", "o"]
],
op: [
["Dig deep: name the most obscure player you can from the 2001-02 Kings roster.", "c", "o", 2, "Mike Bibby*1|Chucky Brown*4|Doug Christie*2|Mateen Cleaves*4|Vlade Divac~vlade*1|Lawrence Funderburke*4|Bobby Jackson*2|Scot Pollard*3|Brent Price*4|Jabari Smith*4|Peja Stojaković~peja stojakovic~peja*1|Hedo Türkoğlu~hedo turkoglu~hedo*2|Gerald Wallace*3|Chris Webber~c-webb*1"],
["Name a Sacramento-era King who made an All-Star team.", "p", "o", 2, "Mitch Richmond*3|Chris Webber*1|Peja Stojaković~peja*2|Brad Miller*4|Vlade Divac*3|DeMarcus Cousins~boogie*1|De'Aaron Fox*1|Domantas Sabonis*2"],
["Skip the stars. Name the most forgotten player you can from the 2022-23 Kings roster.", "c", "n", 2, "Harrison Barnes*2|Deonte Burton*4|Terence Davis*4|Matthew Dellavedova*4|PJ Dozier*4|Kessler Edwards*4|Keon Ellis*5|De'Aaron Fox*1|Richaun Holmes*4|Kevin Huerter*2|Alex Len*4|Trey Lyles*3|Chimezie Metu*4|Davion Mitchell*3|Chima Moneke*4|Malik Monk*2|Keegan Murray*2|KZ Okpala*5|Neemias Queta*4|Domantas Sabonis*1"],
["Name a Kings head coach since 2000.", "i", "n", 3, "Rick Adelman*2|Eric Musselman*4|Reggie Theus*3|Kenny Natt*5|Paul Westphal*4|Keith Smart*4|Michael Malone*3|Tyrone Corbin*5|George Karl*3|Dave Joerger*3|Luke Walton*2|Alvin Gentry*4|Mike Brown*1|Doug Christie*3"]
],
dp: [
["Who won Coach of the Year unanimously for the 2022-23 Kings?", "i", "n", "Mike Brown"],
["Which Kings guard won Sixth Man of the Year in 2003?", "p", "o", "Bobby Jackson"],
["Which Kings point guard was nicknamed 'White Chocolate'?", "p", "o", "Jason Williams~j will"]
]});

B("DAL", {
mc: [
["Who did Dallas beat in the 2011 Finals?", "Miami Heat", "Los Angeles Lakers", "Boston Celtics", "Oklahoma City Thunder", 1, "c", "n"],
["Which team drafted Dirk Nowitzki in 1998 before trading him to Dallas?", "Milwaukee Bucks", "Boston Celtics", "Charlotte Hornets", "Toronto Raptors", 3, "p", "o"],
["The 67-win 2007 Mavericks were upset in the first round by...", "Golden State Warriors", "Denver Nuggets", "Houston Rockets", "Phoenix Suns", 1, "c", "o"],
["In which year was Luka Dončić traded to the Lakers?", "2025", "2024", "2023", "2026", 1, "h", "n"],
["In which year did Mark Cuban buy the Mavericks?", "2000", "1996", "2004", "1998", 3, "h", "o"],
["Who beat Dallas in the 2024 Finals?", "Boston Celtics", "Miami Heat", "Denver Nuggets", "New York Knicks", 1, "c", "n"]
],
op: [
["Name the deepest bench guy you remember from the 2011 champion Mavericks roster.", "c", "n", 2, "Alexis Ajinça*4|J.J. Barea~jj barea*2|Rodrigue Beaubois~roddy beaubois*4|Corey Brewer*4|Caron Butler*3|Brian Cardinal*4|Tyson Chandler*1|Brendan Haywood*3|Dominique Jones*5|Jason Kidd*1|Ian Mahinmi*4|Shawn Marion~the matrix*2|Steve Novak*4|Dirk Nowitzki~dirk*1|Sasha Pavlović*4|DeShawn Stevenson*3|Peja Stojaković~peja stojakovic~peja*3|Jason Terry~jet*1"],
["Name one of the Mavericks' early-2000s 'Big Three'.", "p", "o", 2, "Dirk Nowitzki*1|Steve Nash*1|Michael Finley*2"],
["Name a Maverick who made an All-Star team since 2000.", "p", "o", 2, "Michael Finley*3|Steve Nash*2|Dirk Nowitzki*1|Josh Howard*4|Luka Dončić~luka doncic~luka*1|Jason Kidd*3|Kyrie Irving*2|Anthony Davis*3"],
["Name a Mavericks head coach.", "i", "o", 3, "Dick Motta*4|John MacLeod*5|Richie Adubato*5|Quinn Buckner*5|Jim Cleamons*5|Don Nelson*2|Avery Johnson*3|Rick Carlisle*1|Jason Kidd*1|Gar Heard*5|Dusty May*2"]
],
dp: [
["Which Maverick won Sixth Man of the Year in 2009?", "p", "o", "Jason Terry~jet"],
["Who coached the 2011 champion Mavericks?", "i", "n", "Rick Carlisle"],
["Which team beat Dallas in the 2006 Finals?", "c", "o", "Miami Heat~heat~miami"]
]});

B("HOU", {
mc: [
["Before Houston, the Rockets began in which city?", "San Diego", "Buffalo", "Cincinnati", "Kansas City", 2, "h", "o"],
["In which years did Houston win back-to-back titles?", "1994 and 1995", "1993 and 1994", "1995 and 1996", "1986 and 1987", 1, "c", "o"],
["As what seed did the 1995 Rockets win the title?", "6th", "5th", "7th", "8th", 3, "c", "o"],
["In which year did Houston draft Yao Ming No. 1 overall?", "2002", "2001", "2003", "2000", 1, "p", "o"],
["In which season-ending year did James Harden win MVP?", "2018", "2017", "2019", "2020", 2, "p", "n"],
["How many straight games did the 2007-08 Rockets win?", "22", "18", "20", "27", 3, "i", "o"]
],
op: [
["Go past the starters: name the least-remembered player you can from the 1994 champion Rockets roster.", "c", "o", 3, "Scott Brooks*4|Matt Bullard*4|Sam Cassell*2|Earl Cureton*5|Mario Elie*3|Carl Herrera*4|Robert Horry*1|Chris Jent*5|Vernon Maxwell~mad max*2|Hakeem Olajuwon~the dream~hakeem*1|Richard Petruška*5|Eric Riley*4|Larry Robinson*4|Kenny Smith~the jet*2|Otis Thorpe*2"],
["Name a Rocket who won NBA MVP.", "p", "o", 2, "Moses Malone*3|Hakeem Olajuwon~hakeem*1|James Harden~the beard*1"],
["Name a Rocket who made an All-Star team since 2000.", "p", "o", 2, "Steve Francis~stevie franchise*3|Yao Ming~yao*1|Tracy McGrady~t-mac~tmac*1|Dwight Howard*3|James Harden*1|Russell Westbrook*3|Alperen Şengün~alperen sengun~sengun*2|Kevin Durant~kd*2"]
,
["Name a Rockets head coach.", "i", "o", 3, "Tom Nissalke*5|Del Harris*4|Bill Fitch*4|Don Chaney*4|Rudy Tomjanovich*1|Jeff Van Gundy*2|Rick Adelman*3|Kevin McHale*2|J.B. Bickerstaff*4|Mike D'Antoni*1|Stephen Silas*3|Ime Udoka*1|Alex Hannum*5|Johnny Egan*5|Jack McMahon*5|Tex Winter*4"]
],
dp: [
["Who did Houston draft No. 1 overall in 1983?", "h", "o", "Ralph Sampson"],
["Who coached the Rockets' 1994 and 1995 title teams?", "i", "o", "Rudy Tomjanovich~rudy t"],
["Who did Houston trade to Portland for Clyde Drexler in 1995?", "h", "o", "Otis Thorpe"]
]});

B("MEM", {
mc: [
["Before Memphis, the Grizzlies played in...", "Vancouver", "Seattle", "Kansas City", "Charlotte", 1, "h", "o"],
["In which year did the Grizzlies move to Memphis?", "2001", "1999", "2003", "2005", 2, "h", "o"],
["Ja Morant played college basketball at...", "Murray State", "Memphis", "Duke", "Ohio State", 1, "p", "n"],
["As a No. 8 seed in 2011, Memphis upset which No. 1 seed?", "San Antonio Spurs", "Los Angeles Lakers", "Oklahoma City Thunder", "Dallas Mavericks", 2, "c", "n"],
["Who coached Memphis to the 2013 Western Conference Finals?", "Lionel Hollins", "Dave Joerger", "Marc Iavaroni", "Taylor Jenkins", 3, "i", "n"],
["Which team swept Memphis in the 2013 Western Conference Finals?", "San Antonio Spurs", "Oklahoma City Thunder", "Los Angeles Clippers", "Golden State Warriors", 3, "c", "n"]
],
op: [
["Dig deep: name the most obscure player you can from the 2012-13 'Grit and Grind' Grizzlies roster.", "p", "n", 2, "Tony Allen~grindfather*1|Darrell Arthur*4|Jerryd Bayless*3|Mike Conley*1|Ed Davis*4|Austin Daye*5|Keyon Dooling*5|Wayne Ellington*4|Marc Gasol*1|Rudy Gay*2|Hamed Haddadi*4|Chris Johnson*4|Jon Leuer*5|Dexter Pittman*4|Quincy Pondexter*4|Tayshaun Prince*3|Zach Randolph~z-bo~zbo*1|Josh Selby*4|Marreese Speights*4|Tony Wroten*5"],
["Name a Grizzly who made an All-Star team.", "p", "o", 2, "Pau Gasol*2|Zach Randolph*2|Marc Gasol*2|Ja Morant*1|Jaren Jackson Jr.~jjj~jaren jackson*2"],
["Name a Grizzly who won Rookie of the Year or Defensive Player of the Year.", "i", "o", 3, "Pau Gasol*3|Marc Gasol*2|Ja Morant*1|Jaren Jackson Jr.~jjj*2"],
["Name a Grizzlies head coach.", "i", "o", 3, "Brian Winters*5|Stu Jackson*5|Brian Hill*5|Sidney Lowe*4|Hubie Brown*3|Mike Fratello*3|Marc Iavaroni*4|Lionel Hollins*2|Dave Joerger*3|David Fizdale*3|J.B. Bickerstaff~jb bickerstaff*3|Taylor Jenkins*1|Tuomas Iisalo*3|Johnny Davis*5"]
],
dp: [
["Who was the Vancouver Grizzlies' first-ever draft pick, in 1995?", "h", "o", "Bryant Reeves~big country"],
["Which guard, drafted No. 2 by Vancouver in 1999, refused to play there?", "h", "o", "Steve Francis"],
["Which Grizzly won Sixth Man of the Year in 2006?", "p", "o", "Mike Miller"]
]});

B("NOP", {
mc: [
["Before becoming the Pelicans, New Orleans' team was called the...", "Hornets", "Jazz", "Buccaneers", "Bobcats", 1, "h", "n"],
["In which year did New Orleans draft Zion Williamson No. 1 overall?", "2019", "2018", "2020", "2017", 1, "p", "n"],
["Anthony Davis played college basketball at...", "Kentucky", "Kansas", "Duke", "Texas", 1, "p", "n"],
["In which year did the team become the Pelicans?", "2013", "2011", "2014", "2015", 2, "h", "n"],
["Which team beat Chris Paul's Hornets in seven games in the 2008 second round?", "San Antonio Spurs", "Los Angeles Lakers", "Dallas Mavericks", "Utah Jazz", 3, "c", "o"],
["After Hurricane Katrina, the Hornets played most home games in which city?", "Oklahoma City", "Baton Rouge", "Houston", "Memphis", 2, "h", "o"]
],
op: [
["Name a New Orleans player who made an All-Star team.", "p", "o", 2, "Baron Davis*4|Jamaal Magloire*5|David West*3|Chris Paul~cp3*1|Anthony Davis~ad~the brow*1|DeMarcus Cousins~boogie*3|Brandon Ingram*2|Zion Williamson~zion*1"],
["Name a player New Orleans received from the Lakers in the Anthony Davis trade.", "h", "n", 2, "Lonzo Ball*1|Brandon Ingram*1|Josh Hart*3"],
["Skip the stars. Name the most forgotten player you can from the 2007-08 Hornets roster.", "c", "o", 3, "Chris Andersen~birdman*3|Hilton Armstrong*4|Ryan Bowen*5|Rasual Butler*4|Tyson Chandler*1|Melvin Ely*5|Bobby Jackson*4|Mike James*4|Jannero Pargo*3|Chris Paul*1|Morris Peterson*3|Peja Stojaković~peja*2|Marcus Vinicius*4|Bonzi Wells*3|David West*1|Julian Wright*4"]
,
["Name a player New Orleans drafted No. 1 overall.", "h", "n", 1, "Anthony Davis*1|Zion Williamson*1"]
],
dp: [
["Who did New Orleans take at No. 4 in the 2005 draft?", "p", "o", "Chris Paul~cp3"],
["Name a player New Orleans got from Milwaukee in the 2020 Jrue Holiday trade.", "h", "n", "Eric Bledsoe|George Hill"],
["Which Pelican won Most Improved Player in 2020?", "p", "n", "Brandon Ingram"]
]});

B("SAS", {
mc: [
["How many championships have the Spurs won?", "5", "4", "6", "3", 1, "c", "n"],
["The Spurs began in the ABA as the...", "Dallas Chaparrals", "Denver Rockets", "Texas Stars", "Houston Mavericks", 3, "h", "o"],
["In which year did San Antonio draft Tim Duncan No. 1 overall?", "1997", "1996", "1998", "1999", 1, "p", "o"],
["Who was Finals MVP for San Antonio in 2014?", "Kawhi Leonard", "Tim Duncan", "Tony Parker", "Manu Ginóbili", 1, "c", "n"],
["What was George Gervin's nickname?", "The Iceman", "The Glove", "The Admiral", "The Dream", 1, "p", "o"],
["In which season-ending year did Victor Wembanyama win Rookie of the Year?", "2024", "2023", "2025", "2022", 1, "p", "n"]
],
op: [
["Name a Spur who won Finals MVP.", "c", "o", 2, "Tim Duncan~timmy*1|Tony Parker*2|Kawhi Leonard*1"],
["Name the deepest bench guy you remember from the 2014 champion Spurs roster.", "c", "n", 2, "Jeff Ayres*5|Aron Baynes*4|Marco Belinelli*3|Matt Bonner~red mamba*3|Shannon Brown*4|Austin Daye*5|Nando De Colo*4|Boris Diaw*2|Tim Duncan*1|Manu Ginóbili~manu ginobili~manu*1|Danny Green*2|Damion James*5|Othyus Jeffers*4|Cory Joseph*3|Kawhi Leonard*1|Patty Mills*2|Tony Parker*1|Tiago Splitter*3|Malcolm Thomas*4"],
["Name a player whose number the Spurs have retired.", "h", "o", 3, "George Gervin~iceman*2|James Silas*5|Johnny Moore*5|Avery Johnson*3|Sean Elliott*3|David Robinson~the admiral*1|Tim Duncan*1|Bruce Bowen*3|Manu Ginóbili~manu ginobili~manu*1|Tony Parker*1"],
["Go past the starters: name the least-remembered player you can from the 1999 champion Spurs roster.", "c", "o", 3, "Antonio Daniels*3|Tim Duncan*1|Mario Elie*3|Sean Elliott*2|Andrew Gaze*5|Jaren Jackson*4|Avery Johnson*2|Steve Kerr*2|Jerome Kersey*4|Gerard King*5|Will Perdue*4|David Robinson*1|Malik Rose*3|Brandon Williams*4"]
],
dp: [
["Who hit the 'Memorial Day Miracle' against Portland in 1999?", "c", "o", "Sean Elliott"],
["Which Spur won Sixth Man of the Year in 2008?", "p", "o", "Manu Ginóbili~manu ginobili~manu"],
["On 2011 draft night San Antonio traded George Hill to Indiana for whose rights?", "h", "n", "Kawhi Leonard"]
]});

/* Year each question is about, in pool order (mc, op, dp). 0 = answerable from any era (the answer list includes current players or coaches).
   The quiz only asks questions from the years a fan says they've been watching. New questions can carry their year inline as the last element instead. */
window.FC_YRS = {
ATL:{mc:[1968,1958,1988,2015,2018,2021],op:[2015,1995,2015,0],dp:[2007,2021,1958,2005]},
BOS:{mc:[0,1969,2008,2024,1965,1960],op:[1986,2008,0,2024,0],dp:[2007,1986,2022]},
BKN:{mc:[1976,2012,2002,2002,2013],op:[2021,1990,0,2023,2004],dp:[1991,2002,2000]},
NYK:{mc:[1973,1970,1999,1999,2022,1985],op:[1970,1990,0,0],dp:[2014,1973,1997]},
PHI:{mc:[1963,1983,1967,2001,2013,2023],op:[0,1983,2017,0],dp:[2001,2001,1967]},
TOR:{mc:[1995,2019,2000,1995,2012],op:[2019,0,0,0],dp:[2018,2019,2018]},
CHI:{mc:[1966,1996,1989,2011,1997,1991],op:[1996,1998,0,2014],dp:[1996,1987,1998]},
CLE:{mc:[2016,2003,2016,2007,1970,2017],op:[2016,0,2000,2014],dp:[2016,2016,2014]},
DET:{mc:[1957,2004,1990,2004,2003,1981],op:[2004,1989,2004,0],dp:[2006,1989,1990]},
IND:{mc:[1973,1995,2000,2025,2000,2004],op:[2000,2025,0,2018],dp:[2025,2017,2000]},
MIL:{mc:[1971,2021,2021,2013,1975,2001],op:[2021,0,0,2001],dp:[1971,1994,2017]},
CHA:{mc:[1988,2014,2002,1991,2011,2021],op:[0,0,0,1993],dp:[1996,2010,1993]},
MIA:{mc:[1988,2006,2013,2023,2006,1995],op:[2013,2013,0,2006],dp:[2022,2019,2006]},
ORL:{mc:[1992,1995,2009,1993,2011,2022],op:[2009,0,0,0],dp:[2009,1995,2009]},
WAS:{mc:[1978,1997,2007,2003,1978,2010],op:[1980,2015,2017,2010],dp:[1998,1978,1969]},
DEN:{mc:[2023,2014,1994,1977,2023,2003],op:[2023,1990,0,0],dp:[2011,1994,2016]},
MIN:{mc:[1995,2004,2020,1989,2024,2024],op:[0,2024,0,2007],dp:[1996,2024,2016]},
OKC:{mc:[2008,2025,2012,2017,1979,2019],op:[2025,0,1985,0],dp:[2012,1979,2007]},
POR:{mc:[1977,1977,1984,2019,1995,1977],op:[1977,0,1991,2007],dp:[1977,2007,2007]},
UTA:{mc:[1974,1998,2003,1995,2011,2017],op:[1995,1998,0,2018],dp:[1998,1989,2022]},
GSW:{mc:[1962,1962,2016,2007,1975,2022,1990],op:[0,0,2015,2017,0,2012],dp:[2012,2012,2007,1995]},
LAC:{mc:[1970,2014,2024,2021,2009,2014],op:[2014,2019,0,0],dp:[2019,1975,2015]},
LAL:{mc:[1960,2006,1980,2020,1972,1996],op:[2008,0,0,1987,2019],dp:[2004,2010,1980]},
PHX:{mc:[1969,1976,1993,2006,2021,2006],op:[2021,1993,2006,0],dp:[2007,2021,1976]},
SAC:{mc:[1951,2002,2018,2023,2023,1965],op:[2002,0,2023,0],dp:[2023,2003,2000]},
DAL:{mc:[2011,1998,2007,2025,2000,2024],op:[2011,2004,0,0],dp:[2009,2011,2006]},
HOU:{mc:[1971,1995,1995,2002,2018,2008],op:[1994,2018,0,0],dp:[1983,1995,1995]},
MEM:{mc:[2001,2001,2019,2011,2013,2013],op:[2013,0,0,0],dp:[1995,1999,2006]},
NOP:{mc:[2013,2019,2012,2013,2008,2006],op:[0,2019,2008,2019],dp:[2005,2020,2020]},
SAS:{mc:[0,1967,1997,2014,1980,2024],op:[2014,2014,2000,1999],dp:[1999,2008,2011]}
};

/* Recent-era additions (2023 on), year inline as the last element. */
function ADD(t, d) { const b = window.FC_BANK[t]; ["mc", "op", "dp"].forEach(k => (d[k] || []).forEach(q => b[k].push(q))); }

ADD("GSW", {
mc: [
["Golden State traded for which star at the 2025 trade deadline?", "Jimmy Butler", "Zach LaVine", "Brandon Ingram", "De'Aaron Fox", 1, "p", "n", 2025],
["Klay Thompson left the Warriors in 2024 to sign with which team?", "Dallas Mavericks", "Los Angeles Lakers", "Orlando Magic", "Oklahoma City Thunder", 1, "h", "n", 2024],
["Which team knocked the Warriors out of the 2024 Play-In Tournament?", "Sacramento Kings", "Los Angeles Lakers", "New Orleans Pelicans", "Phoenix Suns", 2, "c", "n", 2024],
["Who did Golden State beat in seven games in the 2025 first round?", "Houston Rockets", "Memphis Grizzlies", "Denver Nuggets", "LA Clippers", 2, "c", "n", 2025],
["Which team eliminated the defending champion Warriors in the 2023 second round?", "Los Angeles Lakers", "Sacramento Kings", "Denver Nuggets", "Phoenix Suns", 2, "c", "n", 2023],
["Which Warrior made the 2023-24 All-Rookie First Team?", "Brandin Podziemski", "Trayce Jackson-Davis", "Moses Moody", "Jonathan Kuminga", 3, "p", "n", 2024]
],
dp: [
["Who did Golden State send to Washington in the 2023 trade for Chris Paul?", "h", "n", "Jordan Poole", 2023],
["Which team ended the Warriors' 2025 playoff run in the second round?", "c", "n", "Minnesota Timberwolves~timberwolves~wolves~minnesota", 2025],
["With the No. 19 pick in 2023, Golden State drafted which guard?", "p", "n", "Brandin Podziemski~podz", 2023]
]});
ADD("GSW", {
mc: [
["Who did Golden State take with the No. 2 pick in 2020?", "James Wiseman", "LaMelo Ball", "Anthony Edwards", "Onyeka Okongwu", 2, "p", "n", 2020],
["What was Golden State's record in the shortened 2019-20 season?", "15-50", "19-46", "22-43", "12-53", 3, "i", "n", 2020]
],
op: [
["Dig deep: name the most obscure player you can from the 15-50 2019-20 Warriors roster.", "p", "n", 5, "Dragan Bender*5|Ky Bowman*5|Alec Burks*3|Willie Cauley-Stein~wcs*3|Marquese Chriss*4|Stephen Curry*1|Jacob Evans*5|Draymond Green*1|Damion Lee*3|Kevon Looney*2|Mychal Mulder*5|Zach Norvell*4|Jeremy Pargo*5|Eric Paschall*3|Jordan Poole*2|Chasson Randle*4|Glenn Robinson III~glenn robinson*4|D'Angelo Russell~dlo*1|Alen Smailagić~alen smailagic*5|Omari Spellman*5|Juan Toscano-Anderson~jta*3|Andrew Wiggins*1|Klay Thompson*1", 2020],
["Skip the stars. Name the most forgotten player you can from the 2022 champion Warriors roster.", "c", "n", 4, "Nemanja Bjelica*4|Chris Chiozza*5|Stephen Curry*1|Jeff Dowtin*5|Draymond Green*1|Andre Iguodala~iggy*2|Jonathan Kuminga*2|Damion Lee*3|Kevon Looney*2|Moses Moody*3|Gary Payton II~gp2*2|Jordan Poole*1|Otto Porter Jr.~otto porter*2|Klay Thompson*1|Juan Toscano-Anderson~jta*3|Quinndary Weatherspoon*5|Andrew Wiggins*1|James Wiseman*3", 2022],
["Name the deepest bench guy you remember from the 2017 champion Warriors roster.", "c", "n", 4, "Matt Barnes*3|Ian Clark*4|Stephen Curry*1|Kevin Durant~kd*1|Draymond Green*1|Andre Iguodala*1|Damian Jones*4|Shaun Livingston*2|Kevon Looney*3|James Michael McAdoo*5|Patrick McCaw*3|JaVale McGee*2|Zaza Pachulia*2|Klay Thompson*1|Anderson Varejão~anderson varejao*4|Briante Weber*5|David West*3", 2017],
["Go past the starters: name the least-remembered player you can from the 2018 champion Warriors roster.", "c", "n", 4, "Jordan Bell*3|Chris Boucher*5|Omri Casspi*3|Quinn Cook*4|Stephen Curry*1|Kevin Durant~kd*1|Draymond Green*1|Andre Iguodala*1|Damian Jones*4|Shaun Livingston*2|Kevon Looney*3|Patrick McCaw*3|JaVale McGee*2|Zaza Pachulia*2|Klay Thompson*1|David West*3|Nick Young~swaggy p*2", 2018],
["Dig deep: name the most obscure player you can from the 2018-19 Warriors roster.", "p", "n", 4, "Jordan Bell*3|Andrew Bogut*3|Quinn Cook*3|DeMarcus Cousins~boogie*1|Stephen Curry*1|Marcus Derrickson*5|Kevin Durant~kd*1|Jacob Evans*5|Draymond Green*1|Andre Iguodala*2|Jonas Jerebko*4|Damian Jones*4|Damion Lee*4|Shaun Livingston*2|Kevon Looney*2|Alfonzo McKinnie*4|Klay Thompson*1", 2019],
["Name a player Golden State gave up in the 2025 Jimmy Butler trade.", "h", "n", 3, "Andrew Wiggins*1|Dennis Schröder~dennis schroder*2|Kyle Anderson~slo mo*3|Lindy Waters III~lindy waters*4", 2025],
["Name a player Golden State sent to Minnesota in the 2020 Andrew Wiggins trade.", "h", "n", 3, "D'Angelo Russell~dlo*1|Jacob Evans*4|Omari Spellman*4", 2020],
["Name a player Golden State drafted in 2020.", "h", "n", 3, "James Wiseman*1|Nico Mannion*3|Justinian Jessup*5", 2020]
],
dp: [
["Who did Golden State draft at No. 41 in 2019 out of Villanova?", "p", "n", "Eric Paschall", 2019],
["Who did Golden State draft at No. 48 in 2020 out of Arizona?", "p", "n", "Nico Mannion", 2020],
["Name a player Golden State took in the second round of the 2019 draft.", "h", "n", "Alen Smailagić~alen smailagic~smailagic|Eric Paschall", 2019],
["Who led the 15-50 2019-20 Warriors in scoring?", "i", "n", "D'Angelo Russell~dlo", 2020],
["Which undrafted Oakland native won a ring with the 2022 Warriors?", "p", "n", "Juan Toscano-Anderson~jta", 2022],
["Who came to Golden State in the 2019 Kevin Durant sign-and-trade with Brooklyn?", "h", "n", "D'Angelo Russell~dlo", 2019]
]});
ADD("ATL", {mc: [
["Who did Atlanta take No. 1 overall in the 2024 draft?", "Zaccharie Risacher", "Alex Sarr", "Reed Sheppard", "Stephon Castle", 1, "p", "n", 2024],
["Which Hawk won Most Improved Player in 2025?", "Dyson Daniels", "Jalen Johnson", "Onyeka Okongwu", "Bogdan Bogdanović", 2, "p", "n", 2025]]});
ADD("BOS", {mc: [
["Which team eliminated Boston in the 2025 second round?", "New York Knicks", "Miami Heat", "Orlando Magic", "Indiana Pacers", 1, "c", "n", 2025],
["Jayson Tatum suffered which injury in the 2025 playoffs?", "A torn Achilles", "A torn ACL", "A broken wrist", "A strained hamstring", 2, "p", "n", 2025]]});
ADD("BKN", {mc: [
["Mikal Bridges was traded by Brooklyn in 2024 to which team?", "New York Knicks", "Phoenix Suns", "Orlando Magic", "Houston Rockets", 1, "p", "n", 2024],
["With the No. 8 pick in 2025, the Nets drafted...", "Egor Dëmin", "Kon Knueppel", "Jeremiah Fears", "Khaman Maluach", 3, "h", "n", 2025]]});
ADD("NYK", {mc: [
["Who did the Knicks beat in the 2025 second round to reach the conference finals?", "Boston Celtics", "Detroit Pistons", "Cleveland Cavaliers", "Milwaukee Bucks", 2, "c", "n", 2025],
["Which star did the Knicks acquire in October 2024 in a trade that sent Julius Randle away?", "Karl-Anthony Towns", "Mikal Bridges", "OG Anunoby", "Josh Hart", 1, "p", "n", 2024]]});
ADD("PHI", {mc: [
["Which star did the 76ers sign in 2024 free agency?", "Paul George", "Klay Thompson", "DeMar DeRozan", "Kawhi Leonard", 1, "p", "n", 2024],
["Tyrese Maxey won which award for the 2023-24 season?", "Most Improved Player", "Sixth Man of the Year", "Clutch Player of the Year", "Defensive Player of the Year", 2, "p", "n", 2024]]});
ADD("TOR", {mc: [
["Toronto acquired which All-Star from New Orleans at the 2025 trade deadline?", "Brandon Ingram", "Zion Williamson", "CJ McCollum", "Jonas Valančiūnas", 2, "p", "n", 2025],
["Pascal Siakam was traded by Toronto in January 2024 to which team?", "Indiana Pacers", "Atlanta Hawks", "Sacramento Kings", "Miami Heat", 1, "p", "n", 2024]]});
ADD("CHI", {mc: [
["Chicago traded Alex Caruso to OKC in 2024 for which player?", "Josh Giddey", "Lu Dort", "Cason Wallace", "Isaiah Joe", 2, "p", "n", 2024],
["DeMar DeRozan left the Bulls in a 2024 sign-and-trade to which team?", "Sacramento Kings", "Los Angeles Lakers", "Miami Heat", "Toronto Raptors", 2, "p", "n", 2024]]});
ADD("CLE", {mc: [
["Which Cavalier won Defensive Player of the Year in 2025?", "Evan Mobley", "Jarrett Allen", "Isaac Okoro", "Max Strus", 1, "p", "n", 2025],
["Who became the Cavaliers' head coach in 2024?", "Kenny Atkinson", "J.B. Bickerstaff", "Mark Jackson", "Nate McMillan", 2, "i", "n", 2024]]});
ADD("DET", {mc: [
["In which year did Detroit draft Cade Cunningham No. 1 overall?", "2021", "2020", "2022", "2019", 1, "p", "n", 2021],
["Who coached the Pistons back to the playoffs in 2025?", "J.B. Bickerstaff", "Monty Williams", "Dwane Casey", "Kenny Atkinson", 2, "i", "n", 2025],
["Which team beat Detroit in the 2025 first round?", "New York Knicks", "Cleveland Cavaliers", "Boston Celtics", "Indiana Pacers", 2, "c", "n", 2025]]});
ADD("IND", {mc: [
["Indiana acquired Pascal Siakam in January 2024 from which team?", "Toronto Raptors", "Sacramento Kings", "Atlanta Hawks", "Brooklyn Nets", 1, "p", "n", 2024],
["Tyrese Haliburton suffered which injury in Game 7 of the 2025 Finals?", "A torn Achilles", "A torn ACL", "A broken ankle", "A dislocated shoulder", 2, "p", "n", 2025]]});
ADD("MIL", {mc: [
["In which year did Damian Lillard join the Bucks?", "2023", "2022", "2024", "2021", 1, "p", "n", 2023],
["The Bucks won the 2024 NBA Cup final against which team?", "Oklahoma City Thunder", "Atlanta Hawks", "Houston Rockets", "Los Angeles Lakers", 3, "c", "n", 2024]]});
ADD("CHA", {mc: [
["With the No. 4 pick in 2025, Charlotte drafted...", "Kon Knueppel", "Tre Johnson", "VJ Edgecombe", "Ace Bailey", 2, "p", "n", 2025],
["Brandon Miller was taken with which pick in 2023?", "2nd", "1st", "3rd", "4th", 2, "p", "n", 2023]]});
ADD("MIA", {mc: [
["Jimmy Butler was traded by Miami in 2025 to which team?", "Golden State Warriors", "Phoenix Suns", "Houston Rockets", "Dallas Mavericks", 1, "p", "n", 2025],
["Who did the 8th-seeded Heat beat in the 2023 conference finals?", "Boston Celtics", "Milwaukee Bucks", "New York Knicks", "Philadelphia 76ers", 1, "c", "n", 2023]]});
ADD("ORL", {mc: [
["Orlando traded for which guard from Memphis in 2025?", "Desmond Bane", "Marcus Smart", "Ja Morant", "Luke Kennard", 2, "p", "n", 2025]]});
ADD("WAS", {mc: [
["With the No. 2 pick in 2024, Washington drafted...", "Alex Sarr", "Zaccharie Risacher", "Reed Sheppard", "Matas Buzelis", 2, "p", "n", 2024],
["Bradley Beal was traded by Washington in 2023 to which team?", "Phoenix Suns", "Miami Heat", "Milwaukee Bucks", "Los Angeles Clippers", 1, "p", "n", 2023]]});
ADD("DEN", {mc: [
["In which season-ending year did Nikola Jokić win his third MVP?", "2024", "2023", "2022", "2025", 2, "p", "n", 2024],
["Which head coach did Denver fire in April 2025?", "Michael Malone", "George Karl", "Brian Shaw", "David Adelman", 2, "i", "n", 2025]]});
ADD("MIN", {mc: [
["Which team beat Minnesota in the 2025 Western Conference Finals?", "Oklahoma City Thunder", "Golden State Warriors", "Denver Nuggets", "Los Angeles Lakers", 1, "c", "n", 2025]],
op: [["Name a player Minnesota received from New York in the 2024 Karl-Anthony Towns trade.", "h", "n", 2, "Julius Randle*1|Donte DiVincenzo*2|Keita Bates-Diop*4", 2024]]});
ADD("OKC", {mc: [
["In which season-ending year did Shai Gilgeous-Alexander win his first MVP?", "2025", "2024", "2023", "2022", 2, "p", "n", 2025]]});
ADD("POR", {mc: [
["With the No. 7 pick in 2024, Portland drafted which center?", "Donovan Clingan", "Alex Sarr", "Zach Edey", "Yves Missi", 3, "p", "n", 2024],
["Damian Lillard returned to Portland in which year?", "2025", "2024", "2026", "2023", 2, "p", "n", 2025]]});
ADD("UTA", {mc: [
["In which season-ending year did Lauri Markkanen win Most Improved Player?", "2023", "2022", "2024", "2021", 2, "p", "n", 2023],
["With the No. 5 pick in 2025, Utah drafted...", "Ace Bailey", "Tre Johnson", "Kon Knueppel", "Jeremiah Fears", 2, "p", "n", 2025]]});
ADD("LAC", {mc: [
["The Clippers traded for James Harden in 2023 from which team?", "Philadelphia 76ers", "Brooklyn Nets", "Houston Rockets", "Phoenix Suns", 1, "p", "n", 2023],
["Paul George left the Clippers in 2024 to sign with which team?", "Philadelphia 76ers", "Golden State Warriors", "Orlando Magic", "Oklahoma City Thunder", 1, "p", "n", 2024]]});
ADD("LAL", {mc: [
["Which star did the Lakers send to Dallas in the 2025 Luka Dončić trade?", "Anthony Davis", "Austin Reaves", "D'Angelo Russell", "Rui Hachimura", 1, "p", "n", 2025],
["In which year did the Lakers win the first NBA In-Season Tournament?", "2023", "2022", "2024", "2021", 2, "c", "n", 2023],
["Who became the Lakers' head coach in 2024?", "JJ Redick", "Darvin Ham", "Frank Vogel", "Phil Handy", 1, "i", "n", 2024]]});
ADD("PHX", {mc: [
["Phoenix traded Kevin Durant in 2025 to which team?", "Houston Rockets", "Golden State Warriors", "Miami Heat", "San Antonio Spurs", 1, "p", "n", 2025],
["Bradley Beal came to Phoenix in 2023 from which team?", "Washington Wizards", "Chicago Bulls", "Detroit Pistons", "Miami Heat", 1, "p", "n", 2023]]});
ADD("SAC", {mc: [
["Sacramento traded De'Aaron Fox in 2025 to which team?", "San Antonio Spurs", "Houston Rockets", "Miami Heat", "Orlando Magic", 1, "p", "n", 2025],
["DeMar DeRozan joined the Kings in 2024 from which team?", "Chicago Bulls", "Toronto Raptors", "San Antonio Spurs", "Los Angeles Lakers", 2, "p", "n", 2024]]});
ADD("DAL", {mc: [
["Who did Dallas take No. 1 overall in the 2025 draft?", "Cooper Flagg", "Dylan Harper", "Ace Bailey", "VJ Edgecombe", 1, "p", "n", 2025]],
op: [["Name a player Dallas received from the Lakers in the 2025 Luka Dončić trade.", "h", "n", 2, "Anthony Davis*1|Max Christie*3", 2025]]});
ADD("HOU", {mc: [
["Houston acquired Kevin Durant in 2025 from which team?", "Phoenix Suns", "Brooklyn Nets", "Golden State Warriors", "Dallas Mavericks", 1, "p", "n", 2025],
["Who coached the Rockets to the West's No. 2 seed in 2025?", "Ime Udoka", "Stephen Silas", "Mike D'Antoni", "Kevin McHale", 1, "i", "n", 2025],
["Which team beat Houston in seven games in the 2025 first round?", "Golden State Warriors", "Memphis Grizzlies", "Denver Nuggets", "Minnesota Timberwolves", 2, "c", "n", 2025]]});
ADD("MEM", {mc: [
["Memphis traded Desmond Bane in 2025 to which team?", "Orlando Magic", "Boston Celtics", "Charlotte Hornets", "Utah Jazz", 2, "p", "n", 2025],
["In which season-ending year did Jaren Jackson Jr. win Defensive Player of the Year?", "2023", "2022", "2024", "2025", 2, "p", "n", 2023]]});
ADD("NOP", {mc: [
["New Orleans traded for Dejounte Murray in 2024 from which team?", "Atlanta Hawks", "San Antonio Spurs", "Chicago Bulls", "Memphis Grizzlies", 2, "p", "n", 2024],
["Brandon Ingram was traded by New Orleans in 2025 to which team?", "Toronto Raptors", "Sacramento Kings", "Atlanta Hawks", "Brooklyn Nets", 1, "p", "n", 2025]]});
ADD("SAS", {mc: [
["San Antonio acquired De'Aaron Fox in 2025 from which team?", "Sacramento Kings", "Charlotte Hornets", "Phoenix Suns", "Chicago Bulls", 1, "p", "n", 2025],
["Which Spur won Rookie of the Year in 2025?", "Stephon Castle", "Victor Wembanyama", "Jeremy Sochan", "Devin Vassell", 2, "p", "n", 2025],
["With the No. 2 pick in 2025, San Antonio drafted...", "Dylan Harper", "Cooper Flagg", "Ace Bailey", "VJ Edgecombe", 1, "p", "n", 2025]]});

/* Verified deep cuts: second-round picks 2016-2025 (Wikipedia draft tables incl. draft-night trades) and full season rosters (Basketball-Reference). */
ADD("ATL", {op: [
["Second round, 2016 to 2025: name a player the Hawks drafted or traded into.", "h", "n", 5, "Isaïa Cordinier~isaia cordinier*5|Kay Felder*5|Tyler Dorsey*3|Alpha Kaba*5|Devonte' Graham*2|Bruno Fernando*3|Didi Louzada*5|Skylar Mays*3|Sharife Cooper*3|Ryan Rollins*2|Tyrese Martin*3|Mouhamed Gueye*3|Seth Lundy*3|Nikola Đurišić~nikola djurisic~nikola durisic*5", 2024],
["Dig deep: name the most obscure player you can from the 24-58 Hawks of 2017-18, the tank year before Trae arrived.", "p", "n", 4, "Luke Babbitt*4|Kent Bazemore*2|Marco Belinelli*4|DeAndre' Bembry*4|Nicolás Brussino~nicolas brussino*4|Tyler Cavanaugh*4|Antonius Cleveland*4|John Collins*2|Dewayne Dedmon*2|Malcolm Delaney*4|Tyler Dorsey*3|Jeremy Evans*4|Ersan İlyasova~ersan ilyasova*2|Damion Lee*4|Josh Magette*4|Jaylen Morris*4|Mike Muscala*4|Miles Plumlee*4|Taurean Prince*2|Dennis Schröder~dennis schroder~schroder*1|Isaiah Taylor*4|Andrew White*4", 2018]],
dp: [
["2024 draft, second round: who did the Hawks come away with?", "h", "n", "Nikola Đurišić~nikola djurisic~nikola durisic", 2024],
["The Hawks came out of the 2023 second round with more than one player. Name one.", "h", "n", "Mouhamed Gueye|Seth Lundy", 2023]]});
ADD("BOS", {op: [
["Name a player the Celtics grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Deyonta Davis*5!|Rade Zagorac*5!|Demetrius Jackson*5|Ben Bentil*5|Abdel Nader*2|Semi Ojeleye*2|Kadeem Allen*3|Jabari Bird*5|Carsen Edwards*3|Tremont Waters*3|Yam Madar*5|Juhann Begarin*5|JD Davison*3|Julian Phillips*2!|Jordan Walsh*2|Anton Watson*5|Noah Penda*3!|Amari Williams*5|Max Shulga*5", 2024],
["Hayward broke his ankle on opening night and Kyrie's season ended early. Name the deepest bench guy you remember on those 55-win 2017-18 Celtics.", "p", "n", 4, "Kadeem Allen*3|Aron Baynes*2|Jabari Bird*4|Jaylen Brown*1|Jarell Eddie*4|Jonathan Gibson*4|Gordon Hayward*1|Al Horford*1|Kyrie Irving*1|Shane Larkin*4|Greg Monroe*4|Marcus Morris*2|Abdel Nader*2|Semi Ojeleye*2|Terry Rozier*2|Xavier Silas*4|Marcus Smart*2|Jayson Tatum*1|Daniel Theis*2|Guerschon Yabusele*4", 2018]],
dp: [
["Name a player the Celtics took in the second round in 2025.", "h", "n", "Noah Penda!|Amari Williams|Max Shulga", 2025],
["Name the Celtics' second-round pick from 2024.", "h", "n", "Anton Watson", 2024]]});
ADD("BKN", {op: [
["Real Nets fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Isaiah Whitehead*5|Marcus Paige*5!|Sasha Vezenkov*5|Rodions Kurucs*3|Hamidou Diallo*2!|Nic Claxton*1|Jaylen Hands*5|Jay Scrubb*5!|Reggie Perry*5|Kessler Edwards*3|Marcus Zegarowski*5|RaiQuan Gray*5|Jalen Wilson*3|Adou Thiero*3!", 2024],
["Go past the starters. Name the least-remembered player you can from the 20-62 Nets of 2016-17, the year Boston owned their pick.", "p", "n", 4, "Quincy Acy*4|Anthony Bennett*4|Bojan Bogdanović~bojan bogdanovic*2|Trevor Booker*4|Spencer Dinwiddie*2|Yogi Ferrell*2|Randy Foye*4|Archie Goodwin*4|Justin Hamilton*4|Joe Harris*2|Rondae Hollis-Jefferson*2|Sean Kilpatrick*4|Caris LeVert*2|Jeremy Lin~linsanity*1|Brook Lopez*1|Chris McCullough*4|K.J. McDaniels*4|Andrew Nicholson*4|Luis Scola*4|Greivis Vásquez~greivis vasquez*4|Isaiah Whitehead*4", 2017]],
dp: [
["Who did the Nets take in the second round in 2025?", "h", "n", "Adou Thiero!", 2025],
["2023 draft, second round: who did the Nets come away with?", "h", "n", "Jalen Wilson", 2023]]});
ADD("CHA", {op: [
["Name any second-round pick the Hornets came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Frank Jackson*3!|Dwayne Bacon*3|Devonte' Graham*2|Arnoldas Kulboka*5|Cody Martin*2|Jalen McDaniels*2|Vernon Carey Jr.*3|Nick Richards*2|Grant Riller*5|JT Thor*3|Scottie Lewis*5|Balša Koprivica~balsa koprivica*5!|Bryce McGowens*3|Josh Minott*2!|James Nnaji*5|Colby Jones*3!|Mouhamed Gueye*3!|Amari Bailey*2|KJ Simpson*3|Sion James*3|Ryan Kalkbrenner*3", 2024],
["Skip the stars and name the most forgotten player you can from the 21-61 Hornets of 2023-24, Brandon Miller's rookie year.", "p", "n", 4, "Amari Bailey*2|LaMelo Ball~melo ball*1|Dāvis Bertāns~davis bertans*4|Leaky Black*4|Marques Bolden*4|James Bouknight*4|Miles Bridges*2|Seth Curry*4|Gordon Hayward*1|Théo Maledon~theo maledon*3|Tre Mann*4|Cody Martin*2|Bryce McGowens*3|Nathan Mensah*4|Vasilije Micić~vasilije micic*4|Brandon Miller*1|Frank Ntilikina*2|Aleksej Pokusevski~poku*2|Nick Richards*2|Terry Rozier*2|Ish Smith*2|Nick Smith Jr.*4|JT Thor*3|P.J. Washington*2|Grant Williams*2|Mark Williams*2", 2024]],
dp: [
["2025 draft, second round: name one of the Hornets' picks.", "h", "n", "Sion James|Ryan Kalkbrenner", 2025],
["Name the Hornets' second-round pick from 2024.", "h", "n", "KJ Simpson", 2024]]});
ADD("CHI", {op: [
["Second round, 2016 to 2025: name a player the Bulls drafted or traded into.", "h", "n", 5, "Paul Zipser*5|Jordan Bell*3|Daniel Gafford*2|Marko Simonović~marko simonovic*5|Ayo Dosunmu*1|Julian Phillips*2|Rocco Zikarsky*5|Lachlan Olbrich*5", 2024],
["Dig deep: name the most obscure player you can from the 22-43 Bulls of 2019-20, the last Jim Boylen year.", "p", "n", 4, "Ryan Arcidiacono*4|Wendell Carter Jr.*2|Kris Dunn*2|Cristiano Felício~cristiano felicio*4|Daniel Gafford*2|Shaquille Harrison*4|Chandler Hutchison*4|Luke Kornet*4|Zach LaVine*1|Lauri Markkanen*1|Adam Mokoka*4|Otto Porter Jr.*2|Tomáš Satoranský~tomas satoransky*4|Max Strus*2|Denzel Valentine*4|Coby White*2|Thaddeus Young*2", 2020]],
dp: [
["The Bulls came out of the 2025 second round with more than one player. Name one.", "h", "n", "Rocco Zikarsky!|Lachlan Olbrich", 2025],
["Who did the Bulls take in the second round in 2023?", "h", "n", "Julian Phillips", 2023]]});
ADD("CLE", {op: [
["Name a player the Cavaliers grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Kay Felder*5|Khalifa Diop*5|Isaiah Mobley*3|Luke Travers*5|Emoni Bates*3|Tyrese Proctor*3|Saliou Niang*5", 2024],
["Name the deepest bench guy you remember from the 19-46 Cavs of 2019-20, Darius Garland's rookie year.", "p", "n", 4, "Marques Bolden*4|Jordan Clarkson*1|Tyler Cook*4|Matthew Dellavedova*2|Andre Drummond*1|Danté Exum~dante exum*4|Darius Garland*1|John Henson*4|Brandon Knight*4|Kevin Love*1|J.P. Macura*4|Alfonzo McKinnie*4|Matt Mooney*4|Larry Nance Jr.*2|Malik Newman*4|Cedi Osman*2|Kevin Porter Jr.*1|Collin Sexton*1|Tristan Thompson*2|Dean Wade*4|Ante Žižić~ante zizic*4", 2020]],
dp: [
["Name a player the Cavaliers took in the second round in 2025.", "h", "n", "Tyrese Proctor|Saliou Niang", 2025],
["2023 draft, second round: who did the Cavaliers come away with?", "h", "n", "Emoni Bates", 2023]]});
ADD("DET", {op: [
["Real Pistons fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Michael Gbinije*5|Khyri Thomas*3|Bruce Brown*2|Deividas Sirvydis~deividas sirvydis*5|Isaiah Roby*3!|Jordan Bone*5|Saben Lee*3|JT Thor*3!|Isaiah Livers*2|Luka Garza*3|Balša Koprivica~balsa koprivica*5|Gabriele Procida*5|Ismaël Kamagate~ismael kamagate*5!|James Nnaji*5!|Bobi Klintman*5|Cam Spencer*2!|Chaz Lanier*3", 2024],
["Go past the starters. Name the least-remembered player you can from the 14-68 Pistons of 2023-24, the team that lost 28 straight.", "p", "n", 4, "Marvin Bagley III*4|Buddy Boeheim*4|Bojan Bogdanović~bojan bogdanovic*2|Troy Brown Jr.*4|Alec Burks*4|Malcolm Cazalon*4|Cade Cunningham*1|Jalen Duren*2|Tosan Evbuomwan*4|Malachi Flynn*4|Simone Fontecchio*4|Evan Fournier*2|Danilo Gallinari*1|Taj Gibson*2|Quentin Grimes*4|Joe Harris*2|Killian Hayes*2|Jaden Ivey*2|Kevin Knox*2|Isaiah Livers*2|Chimezie Metu*3|Shake Milton*2|Monte Morris*2|Mike Muscala*4|Jaylen Nowell*3|Jared Rhoden*4|Marcus Sasser*4|Isaiah Stewart*2|Ausar Thompson*2|Stanley Umude*4|James Wiseman*2", 2024]],
dp: [
["Name the Pistons' second-round pick from 2025.", "h", "n", "Chaz Lanier", 2025],
["2024 draft, second round: name one of the Pistons' picks.", "h", "n", "Bobi Klintman|Cam Spencer!", 2024]]});
ADD("IND", {op: [
["Name any second-round pick the Pacers came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Georges Niang*2|Ike Anigbogu*5|Edmond Sumner*3|Alize Johnson*3|Jarrell Brantley*5!|Cassius Stanley*5|Isaiah Todd*5!|Sandro Mamukelashvili*2!|Georgios Kalaitzakis*5!|Andrew Nembhard*2|Kendall Brown*3|Hugo Besson*5!|Jalen Pickett*3!|Mojave King*5|Isaiah Wong*5|Johnny Furphy*3|Juan Núñez~juan nunez*5!|Tristen Newton*3|Enrique Freeman*5|Kam Jones*3|Taelon Peter*5", 2024],
["Skip the stars and name the most forgotten player you can from the 25-57 Pacers of 2021-22, the year Haliburton showed up in the Sabonis trade.", "p", "n", 4, "Justin Anderson*4|Goga Bitadze*4|Oshae Brissett*4|Malcolm Brogdon*1|Ahmad Caver*4|Torrey Craig*4|Chris Duarte*2|Tyrese Haliburton*1|Buddy Hield*1|Nate Hinton*4|Justin Holiday*2|Isaiah Jackson*4|DeJon Jarreau*4|Jeremy Lamb*4|Caris LeVert*2|Kelan Martin*4|T.J. McConnell*2|Reggie Perry*4|Domantas Sabonis*1|Jalen Smith*4|Lance Stephenson*4|Keifer Sykes*4|Terry Taylor*4|Tristan Thompson*2|Myles Turner*1|Brad Wanamaker*4|Duane Washington Jr.*4|Gabe York*4", 2022]],
dp: [
["The Pacers came out of the 2025 second round with more than one player. Name one.", "h", "n", "Kam Jones|Taelon Peter", 2025],
["Name a player the Pacers took in the second round in 2024.", "h", "n", "Johnny Furphy|Juan Núñez~juan nunez!|Tristen Newton|Enrique Freeman", 2024]]});
ADD("MIA", {op: [
["Second round, 2016 to 2025: name a player the Heat drafted or traded into.", "h", "n", 5, "KZ Okpala*3|Bol Bol*2|Nikola Đurišić~nikola djurisic~nikola durisic*5|Pelle Larsson*2", 2024],
["Dig deep: name the most obscure player you can from the 2019-20 bubble Heat, the 5-seed that made the Finals.", "p", "n", 4, "Bam Adebayo*1|Kyle Alexander*4|Jimmy Butler*1|Jae Crowder*2|Goran Dragić~goran dragic*2|Udonis Haslem*2|Tyler Herro*1|Solomon Hill*4|Andre Iguodala*1|James Johnson*4|Derrick Jones Jr.*2|Meyers Leonard*2|Daryl Macon*4|Kendrick Nunn*2|KZ Okpala*3|Kelly Olynyk*2|Duncan Robinson*2|Chris Silva*4|Gabe Vincent*2|Dion Waiters*2|Justise Winslow*2", 2020]],
dp: [
["2024 draft, second round: name one of the Heat's picks.", "h", "n", "Nikola Đurišić~nikola djurisic~nikola durisic!|Pelle Larsson", 2024],
["The Heat came out of the 2019 second round with more than one player. Name one.", "h", "n", "KZ Okpala|Bol Bol!", 2019]]});
ADD("MIL", {op: [
["Name a player the Bucks grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Malcolm Brogdon*1|Patrick McCaw*2!|Sterling Brown*2|Sindarius Thornwell*5!|Jordan Nwora*3|Sam Merrill*3|Isaiah Todd*5!|Sandro Mamukelashvili*2|Georgios Kalaitzakis*5|Hugo Besson*5|Andre Jackson Jr.*3|Chris Livingston*5|Tyler Smith*5|Bogoljub Marković~bogoljub markovic*3", 2024],
["Name the deepest bench guy you remember from the 60-22 Bucks of 2018-19, Giannis' first MVP season.", "p", "n", 4, "Giannis Antetokounmpo~giannis*1|Eric Bledsoe*1|Malcolm Brogdon*1|Sterling Brown*2|Isaiah Canaan*4|Bonzie Colson*4|Pat Connaughton*2|Matthew Dellavedova*2|Donte DiVincenzo*2|Trevon Duval*4|Tim Frazier*4|Pau Gasol*1|John Henson*4|George Hill*2|Ersan İlyasova~ersan ilyasova*2|Brook Lopez*1|Thon Maker*4|Khris Middleton*1|Nikola Mirotić~nikola mirotic*2|Jaylen Morris*4|Jason Smith*4|Tony Snell*4|D.J. Wilson*4|Christian Wood*1", 2019]],
dp: [
["Who did the Bucks take in the second round in 2025?", "h", "n", "Bogoljub Marković~bogoljub markovic", 2025],
["2024 draft, second round: who did the Bucks come away with?", "h", "n", "Tyler Smith", 2024]]});
ADD("NYK", {op: [
["Real Knicks fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Damyean Dotson*3|Ognjen Jaramaz*5|Mitchell Robinson*1|Ignas Brazdeikis*3|Kyle Guy*5!|Jeremiah Robinson-Earl*3!|Rokas Jokubaitis*5|Miles McBride*2|Jericho Sims*2|Trevor Keels*5|Tyler Kolek*2|Ajay Mitchell*2!|Melvin Ajinça~melvin ajinca*5!|Kevin McCullar Jr.*3|Ariel Hukporti*3|Kobe Sanders*5!|Mohamed Diawara*5", 2024],
["Go past the starters. Name the least-remembered player you can from the 21-45 Knicks of 2019-20, RJ Barrett's rookie year.", "p", "n", 4, "Kadeem Allen*3|RJ Barrett*1|Ignas Brazdeikis*3|Reggie Bullock*4|Damyean Dotson*3|Wayne Ellington*4|Taj Gibson*2|Maurice Harkless*4|Kevin Knox*2|Marcus Morris*2|Frank Ntilikina*2|Elfrid Payton*2|Bobby Portis*2|Julius Randle*1|Mitchell Robinson*1|Dennis Smith Jr.*2|Allonzo Trier*4", 2020]],
dp: [
["Name a player the Knicks took in the second round in 2025.", "h", "n", "Kobe Sanders!|Mohamed Diawara", 2025],
["2024 draft, second round: name one of the Knicks' picks.", "h", "n", "Tyler Kolek|Ajay Mitchell!|Melvin Ajinça~melvin ajinca!|Kevin McCullar Jr.|Ariel Hukporti", 2024]]});
ADD("ORL", {op: [
["Name any second-round pick the Magic came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Stephen Zimmerman*5|Jake Layman*5!|Wes Iwundu*3|Ivan Rabb*3!|Melvin Frazier*3|Jarred Vanderbilt*2!|Justin Jackson*3|Talen Horton-Tucker*2!|Jason Preston*3!|Caleb Houstan*3|Andre Jackson Jr.*3!|Antonio Reeves*3!|Noah Penda*3|Amari Williams*5!|Max Shulga*5!", 2024],
["Skip the stars and name the most forgotten player you can from the 21-51 Magic of 2020-21, the year they traded Vučević, Gordon and Fournier.", "p", "n", 4, "Al-Farouq Aminu*4|Cole Anthony*2|Dwayne Bacon*3|Mo Bamba*2|Khem Birch*4|Jordan Bone*4|Ignas Brazdeikis*3|Devin Cannady*4|Wendell Carter Jr.*2|Michael Carter-Williams*4|Gary Clark*4|James Ennis III*4|Evan Fournier*2|Robert Franks*4|Markelle Fultz*2|Aaron Gordon*1|Donta Hall*4|R.J. Hampton*4|Gary Harris*2|Karim Mané*4|Frank Mason III*3|Chuma Okeke*4|Otto Porter Jr.*2|Chasson Randle*4|Terrence Ross*2|Sindarius Thornwell*4|Nikola Vučević~nikola vucevic~vooch*1|Moritz Wagner*4", 2021]],
dp: [
["The Magic came out of the 2025 second round with more than one player. Name one.", "h", "n", "Noah Penda|Amari Williams!|Max Shulga!", 2025],
["Name the Magic's second-round pick from 2024.", "h", "n", "Antonio Reeves!", 2024]]});
ADD("PHI", {op: [
["Second round, 2016 to 2025: name a player the 76ers drafted or traded into.", "h", "n", 5, "Jonah Bolden*3|Jawun Evans*5|Sterling Brown*2|Mathias Lessort*5|Khyri Thomas*3|Isaac Bonga*3|Shake Milton*2|Ray Spalding*5|Kostas Antetokounmpo*5|Carsen Edwards*3|Bruno Fernando*3|Admiral Schofield*5|Marial Shayok*5|Théo Maledon~theo maledon*3|Tyler Bey*3|Isaiah Joe*2|Paul Reed*2|Filip Petrušev~filip petrusev*5|Charles Bassey*2|Adem Bona*3|Johni Broome*3", 2024],
["Peak Process: dig deep and name the most obscure player you can from the 10-72 Sixers of 2015-16.", "p", "n", 4, "Elton Brand*4|Isaiah Canaan*4|Robert Covington*2|Jerami Grant*1|Richaun Holmes*2|Carl Landry*4|Kendall Marshall*4|T.J. McConnell*2|Nerlens Noel*1|Jahlil Okafor*1|Phil Pressey*4|JaKarr Sampson*4|Ish Smith*2|Nik Stauskas*2|Hollis Thompson*4|Sonny Weems*4|Christian Wood*1|Tony Wroten*4", 2016]],
dp: [
["Who did the 76ers take in the second round in 2025?", "h", "n", "Johni Broome", 2025],
["2024 draft, second round: who did the 76ers come away with?", "h", "n", "Adem Bona", 2024]]});
ADD("TOR", {op: [
["Name a player the Raptors grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Dewan Hernandez*5|Jalen Harris*5|Dalano Banton*3|David Johnson*5|Christian Koloko*3|Jonathan Mogbo*3|Jamal Shead*2|Ulrich Chomche*5|Alijah Martin*5", 2024],
["The Raptors played 2020-21 in Tampa. Name the deepest bench guy you remember from that 27-45 roster.", "p", "n", 4, "OG Anunoby*2|Aron Baynes*2|DeAndre' Bembry*4|Khem Birch*4|Chris Boucher*2|Terence Davis*4|Henry Ellenson*4|Malachi Flynn*4|Freddie Gillespie*4|Jalen Harris*4|Rodney Hood*4|Stanley Johnson*4|Alex Len*4|Kyle Lowry*1|Patrick McCaw*2|Norman Powell*2|Pascal Siakam*1|Matt Thomas*4|Gary Trent Jr.*2|Fred VanVleet*1|Yuta Watanabe*4|Paul Watson*4", 2021]],
dp: [
["Name the Raptors' second-round pick from 2025.", "h", "n", "Alijah Martin", 2025],
["Name a player the Raptors took in the second round in 2024.", "h", "n", "Jonathan Mogbo|Jamal Shead|Ulrich Chomche", 2024]]});
ADD("WAS", {op: [
["Real Wizards fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Issuf Sanon*5|Admiral Schofield*5|Vít Krejčí~vit krejci*3!|Cassius Winston*5|Isaiah Todd*5|Yannick Nzosa*5|Tristan Vukčević~tristan vukcevic*5|Trayce Jackson-Davis~tjd*2!|Micah Peavy*5!|Jamir Watkins*3", 2024],
["Go past the starters. Name the least-remembered player you can from the 15-67 Wizards of 2023-24, Jordan Poole's first year in DC.", "p", "n", 4, "Deni Avdija*2|Marvin Bagley III*4|Patrick Baldwin Jr.*4|Jules Bernard*4|Jared Butler*3|Justin Champagnie*4|Bilal Coulibaly*2|Johnny Davis*4|Hamidou Diallo*2|Daniel Gafford*2|Danilo Gallinari*1|Anthony Gill*4|Richaun Holmes*2|Trey Jemison*4|Tyus Jones*2|Corey Kispert*2|Kyle Kuzma*1|Mike Muscala*4|Eugene Omoruyi*4|Jordan Poole*1|Ryan Rollins*2|Landry Shamet*4|Tristan Vukčević~tristan vukcevic*4|Delon Wright*4", 2024]],
dp: [
["2025 draft, second round: name one of the Wizards' picks.", "h", "n", "Micah Peavy!|Jamir Watkins", 2025],
["The Wizards came out of the 2023 second round with more than one player. Name one.", "h", "n", "Tristan Vukčević~tristan vukcevic|Trayce Jackson-Davis~tjd!", 2023]]});
ADD("DAL", {op: [
["Name any second-round pick the Mavericks came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "A.J. Hammons*5|Jalen Brunson*1|Shake Milton*2!|Ray Spalding*5|Kostas Antetokounmpo*5|Deividas Sirvydis~deividas sirvydis*5!|Isaiah Roby*3|Tyrell Terry*3|Tyler Bey*3|Jaden Hardy*2|Melvin Ajinça~melvin ajinca*5|Ariel Hukporti*3!", 2024],
["Skip the stars and name the most forgotten player you can from the 24-58 Mavs of 2017-18, the last season before Luka.", "p", "n", 4, "J.J. Barea*2|Harrison Barnes*1|Gian Clavell*4|Antonius Cleveland*4|Kyle Collinsworth*4|Yogi Ferrell*2|Dorian Finney-Smith*2|Devin Harris*4|Aaron Harrison*4|Scotty Hopson*4|Jalen Jones*4|Maxi Kleber*2|Wesley Matthews*2|Doug McDermott*2|Josh McRoberts*4|Salah Mejri*4|Johnathan Motley*4|Nerlens Noel*1|Dirk Nowitzki*1|Dwight Powell*2|Dennis Smith Jr.*2|Jameel Warney*4|Jeff Withey*4", 2018]],
dp: [
["Name a player the Mavericks took in the second round in 2024.", "h", "n", "Melvin Ajinça~melvin ajinca|Ariel Hukporti!", 2024],
["Who did the Mavericks take in the second round in 2022?", "h", "n", "Jaden Hardy", 2022]]});
ADD("DEN", {op: [
["Second round, 2016 to 2025: name a player the Nuggets drafted or traded into.", "h", "n", 5, "Petr Cornelie*5|Daniel Hamilton*5|Vlatko Čančar~vlatko cancar*3|Monte Morris*2|Jarred Vanderbilt*2|Justin Jackson*3|Thomas Welsh*5|Bol Bol*2|Ismaël Kamagate~ismael kamagate*5|Jalen Pickett*3|Hunter Tyson*3|Maxwell Lewis*5", 2024],
["Dig deep: name the most obscure player you can from the 33-49 Nuggets of 2015-16, Jokić's rookie year.", "p", "n", 4, "Darrell Arthur*4|D.J. Augustin*4|Will Barton*2|Kenneth Faried*2|Randy Foye*4|Danilo Gallinari*1|Erick Green*4|Gary Harris*2|J.J. Hickson*4|Nikola Jokić~nikola jokic~jokic*1|Sean Kilpatrick*4|Joffrey Lauvergne~joffrey lauvergne*4|Mike Miller*4|Emmanuel Mudiay*2|Jameer Nelson*2|Jusuf Nurkić~jusuf nurkic*2|Kostas Papanikolaou~kostas papanikolaou*4|JaKarr Sampson*4|Axel Toupane*4", 2016]],
dp: [
["2023 draft, second round: name one of the Nuggets' picks.", "h", "n", "Jalen Pickett|Hunter Tyson|Maxwell Lewis!", 2023],
["2022 draft, second round: who did the Nuggets come away with?", "h", "n", "Ismaël Kamagate~ismael kamagate", 2022]]});
ADD("GSW", {op: [
["Name a player the Warriors grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Patrick McCaw*2|Jordan Bell*3|Alen Smailagić~alen smailagic*5|Eric Paschall*2|Miye Oni*5!|Nico Mannion*2|Justinian Jessup*5|Ryan Rollins*2|Tyrese Martin*3!|Gui Santos*2|Trayce Jackson-Davis~tjd*2|Quinten Post*2|Koby Brea*5!|Alex Toohey*3|Will Richard*3", 2024]],
dp: [
["The Warriors came out of the 2025 second round with more than one player. Name one.", "h", "n", "Koby Brea!|Alex Toohey|Will Richard", 2025],
["Name the Warriors' second-round pick from 2024.", "h", "n", "Quinten Post", 2024]]});
ADD("HOU", {op: [
["Real Rockets fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Chinanu Onuaku*5|Zhou Qi*5|Isaiah Hartenstein*2|Dillon Brooks*2!|De'Anthony Melton*2|Vincent Edwards*5|Kenyon Martin Jr.*2|Pelle Larsson*2!|Jahmai Mashack*5!", 2024],
["Name the deepest bench guy you remember from the 17-55 Rockets of 2020-21, the year Harden forced his way out.", "p", "n", 4, "D.J. Augustin*4|Avery Bradley*2|Armoni Brooks*4|Sterling Brown*2|Bruno Caboclo*4|DeMarcus Cousins*1|Eric Gordon*2|James Harden*1|Danuel House Jr.*4|DaQuan Jeffries*4|Mason Jones*4|Rodions Kurucs*3|Anthony Lamb*4|KJ Martin*2|Ben McLemore*4|David Nwaba*4|Victor Oladipo*1|Cameron Oliver*4|Kelly Olynyk*2|Justin Patton*4|Kevin Porter Jr.*1|Cameron Reynolds*4|Ray Spalding*4|Jae'Sean Tate*2|Brodric Thomas*4|Khyri Thomas*3|P.J. Tucker*2|John Wall*1|D.J. Wilson*4|Christian Wood*1", 2021]],
dp: [
["Who did the Rockets take in the second round in 2025?", "h", "n", "Jahmai Mashack!", 2025],
["2024 draft, second round: who did the Rockets come away with?", "h", "n", "Pelle Larsson!", 2024]]});
ADD("LAC", {op: [
["Name any second-round pick the Clippers came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Cheick Diallo*5!|David Michineau*5|Diamond Stone*5|Jawun Evans*5|Sindarius Thornwell*5|Terance Mann*2|Jaylen Hands*5!|Daniel Oturu*3|Jay Scrubb*5|Reggie Perry*5!|Jason Preston*3|Brandon Boston Jr.*3|Moussa Diabaté~moussa diabate*3|Jordan Miller*3|Cam Christie*5|Kobe Sanders*5|Mohamed Diawara*5!", 2024],
["Go past the starters. Name the least-remembered player you can from the 2017-18 Clippers, the year after Chris Paul left and Blake got traded midseason.", "p", "n", 4, "Patrick Beverley*2|Avery Bradley*2|Sam Dekker*4|Jawun Evans*4|Danilo Gallinari*1|Blake Griffin*1|Montrezl Harrell*2|Tobias Harris*1|Brice Johnson*4|Wesley Johnson*4|DeAndre Jordan*1|Sean Kilpatrick*4|Boban Marjanović~boban marjanovic~boban*2|Willie Reed*4|Austin Rivers*2|Miloš Teodosić~milos teodosic*2|Sindarius Thornwell*4|Tyrone Wallace*4|C.J. Williams*4|Lou Williams*1|Jamil Wilson*4", 2018]],
dp: [
["Name a player the Clippers took in the second round in 2025.", "h", "n", "Kobe Sanders|Mohamed Diawara!", 2025],
["Name the Clippers' second-round pick from 2024.", "h", "n", "Cam Christie", 2024]]});
ADD("LAL", {op: [
["Second round, 2016 to 2025: name a player the Lakers drafted or traded into.", "h", "n", 5, "Ivica Zubac*1|Thomas Bryant*2|Isaac Bonga*3|Svi Mykhailiuk*2|Talen Horton-Tucker*2|Max Christie*2|Maxwell Lewis*5|Mojave King*5|Bronny James~bronny*1|Adou Thiero*3|Lachlan Olbrich*5", 2024],
["Skip the stars and name the most forgotten player you can from the 26-56 Lakers of 2016-17, the first season after Kobe retired.", "p", "n", 4, "Tarik Black*4|Corey Brewer*4|José Calderón~jose calderon*4|Jordan Clarkson*1|Luol Deng*2|Tyler Ennis*4|Marcelo Huertas*4|Brandon Ingram*1|Timofey Mozgov*2|Larry Nance Jr.*2|David Nwaba*4|Julius Randle*1|Thomas Robinson*4|D'Angelo Russell*1|Lou Williams*1|Metta World Peace*2|Nick Young*2|Ivica Zubac*1", 2017]],
dp: [
["2025 draft, second round: name one of the Lakers' picks.", "h", "n", "Adou Thiero|Lachlan Olbrich!", 2025],
["Who did the Lakers take in the second round in 2024?", "h", "n", "Bronny James~bronny", 2024]]});
ADD("MEM", {op: [
["Name a player the Grizzlies grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Deyonta Davis*5|Rade Zagorac*5|Wang Zhelin*5|Ivan Rabb*3|Dillon Brooks*2|Jevon Carter*2|Xavier Tillman*2|Robert Woodard II*5!|Brandon Boston Jr.*3!|Kennedy Chandler*3|Vince Williams Jr.*2|GG Jackson*2|Tarik Biberović~tarik biberovic*5|Jaylen Wells*1|Cam Spencer*2|Ulrich Chomche*5!|Javon Small*3|Will Richard*3!|Jahmai Mashack*5", 2024],
["Dig deep: name the most obscure player you can from the 22-60 Grizzlies of 2017-18, the year Conley played 12 games.", "p", "n", 4, "Dillon Brooks*2|MarShon Brooks*4|Mario Chalmers*2|Mike Conley*1|Deyonta Davis*4|James Ennis III*4|Tyreke Evans*2|Marc Gasol*1|JaMychal Green*2|Andrew Harrison*4|Myke Henry*4|Vince Hunter*4|Brice Johnson*4|Omari Johnson*4|Jarell Martin*4|Ben McLemore*4|Chandler Parsons*2|Ivan Rabb*3|Xavier Rathan-Mayes*4|Wayne Selden*4|Kobi Simmons*4|Marquis Teague*4|Briante Weber*4|Brandan Wright*4", 2018]],
dp: [
["The Grizzlies came out of the 2025 second round with more than one player. Name one.", "h", "n", "Javon Small|Will Richard!|Jahmai Mashack", 2025],
["Name a player the Grizzlies took in the second round in 2024.", "h", "n", "Jaylen Wells|Cam Spencer|Ulrich Chomche!", 2024]]});
ADD("MIN", {op: [
["Real Timberwolves fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Keita Bates-Diop*3|Jaylen Nowell*3|Daniel Oturu*3!|Bryce McGowens*3!|Josh Minott*2|Kendall Brown*3!|Matteo Spagnolo*5|Leonard Miller*3|Jaylen Clark*5|Bobi Klintman*5!|Rasheer Fleming*3!|Rocco Zikarsky*5", 2024],
["Name the deepest bench guy you remember from the 19-45 Wolves of 2019-20, the year Wiggins went out and D'Angelo Russell came in.", "p", "n", 4, "Keita Bates-Diop*3|Malik Beasley*2|Jordan Bell*3|Robert Covington*2|Allen Crabbe*4|Jarrett Culver*2|Gorgui Dieng*2|Jacob Evans*4|Treveon Graham*4|Juancho Hernangómez~juancho hernangomez~juancho*4|James Johnson*4|Jake Layman*4|Kelan Martin*4|Jordan McLaughlin*4|Shabazz Napier*4|Jaylen Nowell*3|Josh Okogie*2|Naz Reid*2|D'Angelo Russell*1|Jeff Teague*2|Karl-Anthony Towns~kat*1|Jarred Vanderbilt*2|Noah Vonleh*4|Andrew Wiggins*1", 2020]],
dp: [
["2025 draft, second round: name one of the Timberwolves' picks.", "h", "n", "Rasheer Fleming!|Rocco Zikarsky", 2025],
["2024 draft, second round: who did the Timberwolves come away with?", "h", "n", "Bobi Klintman!", 2024]]});
ADD("NOP", {op: [
["Name any second-round pick the Pelicans came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Cheick Diallo*5|David Michineau*5!|Diamond Stone*5!|Frank Jackson*3|Dwayne Bacon*3!|Edmond Sumner*3!|Tony Carr*5|Didi Louzada*5|Alen Smailagić~alen smailagic*5!|Jordan Bone*5!|Elijah Hughes*3!|Nick Richards*2!|Sam Merrill*3!|Herbert Jones*1|Jared Butler*3!|Greg Brown III*5!|E.J. Liddell*3|Karlo Matković~karlo matkovic*5|Antonio Reeves*3|Micah Peavy*5", 2024],
["Go past the starters. Name the least-remembered player you can from the 33-49 Pelicans of 2018-19, the season Anthony Davis asked out.", "p", "n", 4, "Dairis Bertāns~dairis bertans*4|Ian Clark*4|Anthony Davis*1|Cheick Diallo*4|Tim Frazier*4|Andrew Harrison*4|Solomon Hill*4|Jrue Holiday*1|Frank Jackson*3|Stanley Johnson*4|Wesley Johnson*4|Darius Miller*4|Nikola Mirotić~nikola mirotic*2|E'Twaun Moore*2|Jahlil Okafor*1|Elfrid Payton*2|Julius Randle*1|Jason Smith*4|Kenrich Williams*2|Christian Wood*1", 2019]],
dp: [
["Name the Pelicans' second-round pick from 2025.", "h", "n", "Micah Peavy", 2025],
["Who did the Pelicans take in the second round in 2024?", "h", "n", "Antonio Reeves", 2024]]});
ADD("OKC", {op: [
["Second round, 2016 to 2025: name a player the Thunder drafted or traded into.", "h", "n", 5, "Daniel Hamilton*5|Hamidou Diallo*2|Devon Hall*5|Kevin Hervey*5|Théo Maledon~theo maledon*3|Vít Krejčí~vit krejci*3|Cassius Winston*5|Jeremiah Robinson-Earl*3|Rokas Jokubaitis*5|Miles McBride*2|Aaron Wiggins*2|Jaylin Williams*2|Hunter Tyson*3|Keyontae Johnson*5|Ajay Mitchell*2|Brooks Barnhizer*3", 2024],
["Skip the stars and name the most forgotten player you can from the 22-50 Thunder of 2020-21, year one of the rebuild.", "p", "n", 4, "Darius Bazley*4|Tony Bradley*4|Charlie Brown Jr.*4|Moses Brown*4|Gabriel Deck*4|Hamidou Diallo*2|Luguentz Dort~lu dort*2|Shai Gilgeous-Alexander~sga~shai*1|Josh Hall*4|George Hill*2|Jaylen Hoard*4|Al Horford*1|Justin Jackson*3|Ty Jerome*4|Théo Maledon~theo maledon*3|Darius Miller*4|Mike Muscala*4|Svi Mykhailiuk*2|Aleksej Pokusevski~poku*2|Justin Robinson*4|Isaiah Roby*3|Kenrich Williams*2", 2021]],
dp: [
["2025 draft, second round: who did the Thunder come away with?", "h", "n", "Brooks Barnhizer", 2025],
["Name the Thunder's second-round pick from 2024.", "h", "n", "Ajay Mitchell", 2024]]});
ADD("PHX", {op: [
["Name a player the Suns grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Tyler Ulis*2|Davon Reed*5|Alec Peters*5|Élie Okobo~elie okobo*3|George King*5|KZ Okpala*3!|Toumani Camara*2|Oso Ighodaro*3|Kevin McCullar Jr.*3!|Rasheer Fleming*3|Koby Brea*5|Alex Toohey*3!", 2024],
["Dig deep: name the most obscure player you can from the 19-63 Suns of 2018-19, Deandre Ayton's rookie year.", "p", "n", 4, "Quincy Acy*4|Ryan Anderson*2|Trevor Ariza*2|Deandre Ayton*1|Dragan Bender*4|Devin Booker*1|Mikal Bridges*1|Isaiah Canaan*4|Tyson Chandler*2|Jamal Crawford*1|Troy Daniels*4|Jawun Evans*4|Jimmer Fredette*2|Richaun Holmes*2|Josh Jackson*2|Tyler Johnson*4|George King*4|De'Anthony Melton*2|Eric Moreland*4|Élie Okobo~elie okobo*3|Kelly Oubre Jr.*1|Ray Spalding*4|Emanuel Terry*4|T.J. Warren*2", 2019]],
dp: [
["The Suns came out of the 2025 second round with more than one player. Name one.", "h", "n", "Rasheer Fleming|Koby Brea|Alex Toohey!", 2025],
["Name a player the Suns took in the second round in 2024.", "h", "n", "Oso Ighodaro|Kevin McCullar Jr.!", 2024]]});
ADD("POR", {op: [
["Real Trail Blazers fans know the second round. Name one of their picks from 2016 to 2025.", "h", "n", 5, "Jake Layman*5|Gary Trent Jr.*2|CJ Elleby*5|Greg Brown III*5|Gabriele Procida*5!|Jabari Walker*2|Rayan Rupert*5|Tyler Kolek*2!|Oso Ighodaro*3!", 2024],
["Name the deepest bench guy you remember from the 21-61 Blazers of 2023-24, the first season after Dame left.", "p", "n", 4, "Deandre Ayton*1|Ibou Badji*4|Dalano Banton*3|Jamaree Bouyea*4|Malcolm Brogdon*1|Moses Brown*4|Toumani Camara*2|Jerami Grant*1|Ashton Hagans*4|Scoot Henderson*1|Skylar Mays*3|Justin Minaya*4|Taze Moore*4|Kris Murray*4|Duop Reath*4|Rayan Rupert*4|Shaedon Sharpe*1|Anfernee Simons*1|Matisse Thybulle*2|Ish Wainright*4|Jabari Walker*2|Robert Williams*2", 2024]],
dp: [
["2024 draft, second round: name one of the Trail Blazers' picks.", "h", "n", "Tyler Kolek!|Oso Ighodaro!", 2024],
["Who did the Trail Blazers take in the second round in 2023?", "h", "n", "Rayan Rupert", 2023]]});
ADD("SAC", {op: [
["Name any second-round pick the Kings came away with from 2016 to 2025. Draft-night trades count.", "h", "n", 5, "Isaiah Cousins*5|Frank Mason III*3|Gary Trent Jr.*2!|Justin James*5|Ignas Brazdeikis*3!|Kyle Guy*5|Vanja Marinković~vanja marinkovic*5|Xavier Tillman*2!|Robert Woodard II*5|Jahmi'us Ramsey*5|Kenyon Martin Jr.*2!|Neemias Queta*3|Jaden Hardy*2!|Colby Jones*3|Jordan Walsh*2!|Jalen Slawson*5|Jamal Shead*2!|Maxime Raynaud*3", 2024],
["Go past the starters. Name the least-remembered player you can from the 27-55 Kings of 2017-18, De'Aaron Fox's rookie year.", "p", "n", 4, "Bogdan Bogdanović~bogdan bogdanovic~bogi*2|Bruno Caboclo*4|Vince Carter*1|Willie Cauley-Stein*2|Jack Cooley*4|De'Aaron Fox*1|Nigel Hayes-Davis*4|Buddy Hield*1|George Hill*2|Justin Jackson*3|Kosta Koufos*4|Skal Labissière~skal labissiere~skal*2|Frank Mason III*3|Georgios Papagiannis*4|Zach Randolph*1|Malachi Richardson*4|JaKarr Sampson*4|Garrett Temple*2", 2018]],
dp: [
["2025 draft, second round: who did the Kings come away with?", "h", "n", "Maxime Raynaud", 2025],
["Name the Kings' second-round pick from 2024.", "h", "n", "Jamal Shead!", 2024]]});
ADD("SAS", {op: [
["Second round, 2016 to 2025: name a player the Spurs drafted or traded into.", "h", "n", 5, "Jaron Blossomgame*5|Chimezie Metu*3|Quinndary Weatherspoon*3|Tre Jones*2|Joe Wieskamp*3|Kennedy Chandler*3|Leonard Miller*3|Sidy Cissoko*5|Johnny Furphy*3|Juan Núñez~juan nunez*5|Harrison Ingram*3|Kam Jones*3", 2024],
["Skip the stars and name the most forgotten player you can from the 22-60 Spurs of 2022-23, the season that landed them Wembanyama.", "p", "n", 4, "Dominick Barlow*4|Charles Bassey*2|Keita Bates-Diop*3|Malaki Branham*4|Julian Champagnie*4|Zach Collins*2|Gorgui Dieng*2|Devonte' Graham*2|Jordan Hall*4|Alize Johnson*3|Keldon Johnson*1|Stanley Johnson*4|Tre Jones*2|Romeo Langford*4|Sandro Mamukelashvili*2|Doug McDermott*2|Jakob Poeltl*2|Joshua Primo*4|Josh Richardson*2|Isaiah Roby*3|Jeremy Sochan*2|Devin Vassell*1|Blake Wesley*4", 2023]],
dp: [
["Who did the Spurs take in the second round in 2025?", "h", "n", "Kam Jones!", 2025],
["The Spurs came out of the 2024 second round with more than one player. Name one.", "h", "n", "Johnny Furphy!|Juan Núñez~juan nunez|Harrison Ingram", 2024]]});
ADD("UTA", {op: [
["Name a player the Jazz grabbed after pick 30, any draft from 2016 to 2025.", "h", "n", 5, "Isaiah Whitehead*5!|Joel Bolomboy*5|Marcus Paige*5|Tyrone Wallace*5|Thomas Bryant*2!|Nigel Williams-Goss*5|Vincent Edwards*5!|Jarrell Brantley*5|Justin Wright-Foreman*5|Miye Oni*5|Saben Lee*3!|Elijah Hughes*3|Jared Butler*3|Kyle Filipowski*2|Jamir Watkins*3!|John Tonje*5", 2024],
["Dig deep: name the most obscure player you can from the 17-65 Jazz of 2024-25, Kyle Filipowski's rookie year.", "p", "n", 4, "Jordan Clarkson*1|Isaiah Collier*2|John Collins*2|Drew Eubanks*4|Kyle Filipowski*2|Keyonte George*2|Elijah Harkless*4|Taylor Hendricks*4|Johnny Juzang*4|Walker Kessler*2|Lauri Markkanen*1|KJ Martin*2|Patty Mills*2|Svi Mykhailiuk*2|Micah Potter*4|Brice Sensabaugh*4|Collin Sexton*1|Jaden Springer*4|Oscar Tshiebwe*4|Cody Williams*4", 2025]],
dp: [
["Name a player the Jazz took in the second round in 2025.", "h", "n", "Jamir Watkins!|John Tonje", 2025],
["2024 draft, second round: who did the Jazz come away with?", "h", "n", "Kyle Filipowski", 2024]]});

/* 2025-26 season (Wikipedia 2026 Finals, Basketball-Reference rosters and award tables). */
ADD("NYK", {
mc: [
["Who did the Knicks beat in the 2026 Finals to end a 53-year title drought?", "San Antonio Spurs", "Oklahoma City Thunder", "Denver Nuggets", "Minnesota Timberwolves", 1, "c", "n", 2026],
["Who was Finals MVP for the 2026 champion Knicks?", "Jalen Brunson", "Karl-Anthony Towns", "OG Anunoby", "Mikal Bridges", 1, "c", "n", 2026]],
op: [["Skip the stars. Name the most forgotten player you can from the 2025-26 champion Knicks roster.", "c", "n", 3, "Jose Alvarado*2|OG Anunoby*1|Mikal Bridges*1|Jalen Brunson*1|Jordan Clarkson*2|Pacôme Dadiet~pacome dadiet*4|Mohamed Diawara*5|Tosan Evbuomwan*5|Josh Hart*1|Ariel Hukporti*4|Trey Jemison*5|Dillon Jones*5|Tyler Kolek*3|Miles McBride~deuce mcbride*2|Kevin McCullar Jr.*4|Mitchell Robinson*2|Landry Shamet*3|Jeremy Sochan*3|Karl-Anthony Towns~kat*1|Guerschon Yabusele*3", 2026]],
dp: [["Who coached the Knicks to the 2026 championship?", "i", "n", "Mike Brown", 2026]]});
ADD("SAS", {
mc: [
["Who beat the Spurs in the 2026 Finals?", "New York Knicks", "Boston Celtics", "Cleveland Cavaliers", "Detroit Pistons", 1, "c", "n", 2026],
["Victor Wembanyama won Defensive Player of the Year for which season?", "2025-26", "2023-24", "2024-25", "He hasn't won it", 2, "p", "n", 2026]],
op: [["Name the deepest bench guy you remember from the 62-20 2025-26 Spurs roster (the Finals team).", "c", "n", 3, "Harrison Barnes*2|Bismack Biyombo*2|Carter Bryant*3|Stephon Castle*1|Julian Champagnie*2|De'Aaron Fox*1|Dylan Harper*1|Harrison Ingram*4|Keldon Johnson*1|David Jones García~david jones garcia~david jones*5|Luke Kornet*3|Jordan McLaughlin*4|Riley Minix*5|Kelly Olynyk*2|Mason Plumlee*3|Jeremy Sochan*2|Stanley Umude*5|Devin Vassell*1|Lindy Waters III~lindy waters*4|Victor Wembanyama~wemby*1", 2026]],
dp: [["Which Spur won Sixth Man of the Year for 2025-26?", "p", "n", "Keldon Johnson", 2026]]});
ADD("DAL", {mc: [["Cooper Flagg won Rookie of the Year for which season?", "2025-26", "2024-25", "2026-27", "He didn't win it", 1, "p", "n", 2026]]});
ADD("ATL", {dp: [["Which Hawk won Most Improved Player for 2025-26?", "p", "n", "Nickeil Alexander-Walker~naw", 2026]]});
ADD("BOS", {dp: [["Which Celtics coach won Coach of the Year for 2025-26?", "i", "n", "Joe Mazzulla", 2026]]});
