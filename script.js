let m1,m2,m3,m4,m5;
let total,per;

 function grade(){

   if(per>=90){
   return "Grade A 🏆";
   // console.log("Grade A");
}
else if (per>=70){
   return  "Grade B";
   // console.log("Grade B");
}
else if (per>=50){
    return  "Grade C";
   // console.log("Grade C");

}
else if(per>=40){
    return  "✅ Pass";
   // console.log("Pass");

}
else{
   return "Fail";
   // console.log("Fail");
}

 }



function Calculation(){


 m1 = Number(document.getElementById("sub1").value);
 m2 = Number(document.getElementById("sub2").value);
 m3 = Number(document.getElementById("sub3").value);
 m4 = Number(document.getElementById("sub4").value);
 m5 = Number(document.getElementById("sub5").value);

//   mark store

let mark = [m1,m2,m3,m4,m5];
console.log("The Marks Entred By Student: "+mark);

// let markset = new set();
// markset.add("m1");
// markset.add("m2");
// markset.add("m3");
// markset.add("m4");
// markset.add("m5");

// total mark 
total = (m1+m2+m3+m4+m5);
console.log("The Total Marks : "+total);

// percentage 

per = (total/5);
console.log("The Percentage Of the student : "+per);

// Grade Calculation Now 


  let stdGrade = grade(total,per);








 document.getElementById("mark").innerText = total;
 document.getElementById("per").innerText =per;
 document.getElementById("grade").innerText = stdGrade;




   // document.getElementById("marksheet").addEventListener("click",marksheet()) =
   //    document.getElementById("marksheet").style.display = "block";

  

   



   


   










}


function showmarksheet(){
      document.getElementById("marksheet").innerHTML =

    ` 
   

    <h5 class="para">Marksheet Of 1st Semester<h5>

    <table border="2px">
         <thead>
            <th>Subject</th>
            <th>Mark</th>
         </thead>

         <tbody>

            <tr><td>English

            </td>
            <td>${m1}</td></tr>


            <tr><td>Math 1

            </td>
            <td>${m2}</td></tr>

            <tr><td>Math 2

            </td>
            <td>${m3}</td></tr>

            <tr><td>Hindi

            </td>
            <td>${m4}</td></tr>

            <tr><td>Marathi</td>

            </td>
            <td>${m5}</td></tr>


            
    <tr>
      <td>Total Mark : </td>
      <td>${total}</td>
   </tr>

    <tr>
      <td>Percentage:</td>
      <td>${per }</td>

    </tr>

    <tr>
      <td>Grade : </td>
      <td>${grade()}</td>
    </tr>
    


            


            

         </tbody>

      </table>`;

    


   }


   function printMarksheet() {
  window.print();
}









