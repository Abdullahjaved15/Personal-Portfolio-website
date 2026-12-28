from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit
c=canvas.Canvas("public/Abdullah-Javed-CV.pdf",pagesize=(595,842))
c.setTitle("Abdullah Javed | Software Developer")
y=785
def line(s,size=11,b=False,color="#334155",gap=4):
 global y
 f="Helvetica-Bold" if b else "Helvetica"
 c.setFont(f,size)
 c.setFillColor(color)
 for t in simpleSplit(s,f,size,507):
  c.drawString(44,y,t)
  y-=size+4
 y-=gap
def section(s):
 global y
 y-=10
 c.setStrokeColor("#b6cdd3")
 c.line(44,y+13,551,y+13)
 line(s.upper(),11,True,"#007488",8)
def item(s,t):
 line(s,11.5,True,"#10253b",1)
 line(t,gap=14)
line("Abdullah Javed",27,True,"#10253b")
line("Full-Stack Web & Flutter Developer",14,True,"#007488")
line("Sahiwal, Pakistan   /   abdullahch23504@gmail.com   /   +92 327 6776015")
for x,url in [(44,"github.com/Abdullahjaved15"),(215,"linkedin.com/in/abdullah-javed-646368315")]:
 c.setFillColor("#007488")
 c.drawString(x,y,url)
 c.linkURL("https://"+url,(x,y-2,x+c.stringWidth(url,"Helvetica",10),y+11))
y-=20
section("Experience")
item("Freelance Software Developer   /   Independent","Delivered eight projects in six months for local businesses. Gathered requirements directly from clients and built ERP, point-of-sale, dealership management and FBR-integrated systems.")
item("Software Developer Intern   /   COMSATS Software House, Sahiwal   /   Jul - Aug 2026","Worked on database design, API development and access control for CUI ORIC, CUI EVPs and CUI Stock.")
item("Mobile Application Developer Intern   /   DevelopersHub   /   Feb - Mar 2026","Built responsive Flutter interfaces and implemented state management for cross-platform apps.")
item("Mobile Application Developer Intern   /   Excelerate   /   Jan - Feb 2026","Integrated Firebase authentication and real-time data into Flutter applications.")
item("Front-End Web Developer Intern   /   Nexus AI Digital   /   Sep - Oct 2025","Built reusable React components for Global E-Mart's catalog, shopping cart and checkout.")
section("Selected projects")
item("Javed & Sons   /   React, Node.js, Express, MongoDB","Built inventory and bulk order workflows for fruit merchants, with indexed produce search and transaction tracking.")
item("Q-Health   /   Flutter, Dart, Firebase","Created separate patient, doctor and administrator views with live queue updates using Firestore.")
section("Technical skills")
line("Web and data     React, JavaScript, Tailwind CSS, Node.js, Express, REST APIs, PostgreSQL, MongoDB")
line("Mobile and tools     Flutter, Dart, Firebase, SQLite, Git, GitHub, Android Studio, VS Code")
line("Other languages     Python, C++, Java")
section("Education")
item("BS Computer Science   /   COMSATS University Islamabad, Sahiwal Campus","2023 - 2027 (expected)     /     CGPA 3.83 out of 4.00")
print(y)
c.save()
