
const menuOpen = document.getElementById("menu-open");
const menuClose = document.getElementById("menu-close");
const navLinks = document.getElementById("nav-links");

menuOpen.addEventListener("click", () => {
    navLinks.classList.add("active");
    menuOpen.classList.add("menu-open-hide");
    menuClose.classList.add("menu-close-show");
});

menuClose.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuOpen.classList.remove("menu-open-hide");
    menuClose.classList.remove("menu-close-show");
});

/* home-page barchar*/
const ctx = document.getElementById('myChart');

if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2020', '2021', '2022', '2022', '2023', '2024'],
      datasets: [{
        label: 'Publications',
        data: [26, 36, 31, 5, 27, 26],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        x : {
            ticks: {
                color: "#fff"
            }
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: "#fff"
          }
        }
      }
    }
  });
}



// /* professor-page*/

// const professors = [
//   {
//     Name : "Dr. Gowrishankar S",
//     Designation : "Professor",
//     Qualification : "Ph. D.",
//     Email : "gowrishankarnath.cs@drait.edu.in",
//     Phoneno : "8400228844",
//     Image : "#"
//   },
//   {
//     Name : "Dr Harish G",
//     Designation : "Professor",
//     Qualification : "Ph. D.",
//     Email : "o_harishg@yahoo.com",
//     Phoneno : "9008733455",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Smitha Shekar B",
//     Designation : "Professor",
//     Qualification : "Ph. D.",
//     Email : "smithashekarb.cs@drait.edu.in",
//     Phoneno : "9880857197",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Prabha R",
//     Designation : "Professor",
//     Qualification : "Ph. D.",
//     Email : "prabha.cs@drait.edu.in",
//     Phoneno : "6362019924",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Leena Giri G.",
//     Designation : "Associate Professor",
//     Qualification : "Ph. D.",
//     Email : "leenagiri.cs@drait.edu.in",
//     Phoneno : "9886343207",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Suresha D",
//     Designation : "Associate Professor",
//     Qualification : "Ph. D.",
//     Email : "suresha.cs@drait.edu.in",
//     Phoneno : "9900108794",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Srinivasa A. H.",
//     Designation : "Associate Professor",
//     Qualification : "Ph. D.",
//     Email : "srinivasaah.cs@drait.edu.in",
//     Phoneno : "9449611659",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Shamshekhar S. Patil",
//     Designation : "Associate Professor",
//     Qualification : "M.Tech. Ph. D.",
//     Email : "shamshekhar.patil@gmail.com",
//     Phoneno : "9110630820",
//     Image : "#"
//   },
//   {
//     Name : "Veena Potdar",
//     Designation : "Associate Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "veenapotdar.cs@drait.edu.in",
//     Phoneno : "9880185351",
//     Image : "#"
//   },
//   {
//     Name : "Asha Rani K P",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "asharanikp.cs@drait.edu.in",
//     Phoneno : "9035855523",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Praveena M V",
//     Designation : "Assitant Professor",
//     Qualification : "Ph. D.",
//     Email : "praveenamv.cs@drait.edu.in",
//     Phoneno : "9845239169",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Asha K. N.",
//     Designation : "Assitant Professor",
//     Qualification : "Ph. D.",
//     Email : "ashakn.cs@drait.edu.in",
//     Phoneno : "9880646148",
//     Image : "#"
//   },
//   {
//     Name : "Arathi P.",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "arathi.p.cs@drait.edu.in",
//     Phoneno : "9900504698",
//     Image : "#"
//   },
//   {
//     Name : "Vinutha .M .S",
//     Designation : "Assitant Professor",
//     Qualification : "M.E (Ph. D.)",
//     Email : "vinuthams.cs@drait.edu.in",
//     Phoneno : "9611131425",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Madhu .B.",
//     Designation : "Assitant Professor",
//     Qualification : "Ph. D.",
//     Email : "madhub.cs@drait.edu.in",
//     Phoneno : "9945187060",
//     Image : "#"
//   },
//   {
//     Name : "Harish Kumar .H .C.",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech",
//     Email : "harishkumar.hc.cs@drait.edu.in",
//     Phoneno : "9986918275",
//     Image : "#"
//   },
//   {
//     Name : "Jayalakshmi K",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "jayakrcc2014@gmial.com",
//     Phoneno : "9902650440",
//     Image : "#"
//   },
//   {
//     Name : "Uma k. M.",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "uma.km1905@gmail.com",
//     Phoneno : "0000000000",
//     Image : "#"
//   },
//   {
//     Name : "Pusphaveni .H .P.",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "pushpaveni42@yahoo.com",
//     Phoneno : "7204829154",
//     Image : "#"
//   },
//   {
//     Name : "Mr. Chidanandan V",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "chidanandanv.cs@drait.edu.in",
//     Phoneno : "9738515582",
//     Image : "#"
//   },
//   {
//     Name : "Lavanya Sathosh",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech (Ph. D.)",
//     Email : "lavanyasathosh.cs@drait.edu.in",
//     Phoneno : "8884040400",
//     Image : "#"
//   },
//   {
//     Name : "Dr. Veena .A.",
//     Designation : "Assitant Professor",
//     Qualification : "Ph. D.",
//     Email : "veenaram.cs@drait.edu.in",
//     Phoneno : "9480612220",
//     Image : "#"
//   },
//   {
//     Name : "Yashaswini .H .M.",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech ",
//     Email : "yashaswini.hm.iadm@drait.edu.in",
//     Phoneno : "9611371131",
//     Image : "#"
//   },
//   {
//     Name : "Megha L",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech",
//     Email : "meghal.cs@drait.edu.in",
//     Phoneno : "8660802709",
//     Image : "#"
//   },
//   {
//     Name : "Sneha G",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech",
//     Email : "snehag.cs@drait.edu.in",
//     Phoneno : "9449074748",
//     Image : "#"
//   },
//   {
//     Name : "Poornima .R .D",
//     Designation : "Assitant Professor",
//     Qualification : "M. Tech",
//     Email : "poornimard.cs@drait.edu.in",
//     Phoneno : "9108534950",
//     Image : "#"
//   },
// ]

// const facultyContainer = document.getElementById("facultyContaineri");

// function renderFaculty(list) {
//   facultyContainer.innerHTML = "";
//   list.forEach(prof => {
//     const card = document.createElement("div");
//     card.classList.add("faculty-card");
//     card.innerHTML = `
//         <img src="${prof.Image}">
//         <div class ="faculty-info">
//             <h3>${prof.Name}</h3>
//             <p><strong>${prof.Designation.toUpperCase()}</strong></p>
//             <p class="Qualify">Qualification: ${prof.Qualification}</p>
//             <p>Email : <a href="mailto: ${prof.Email}">${prof.Email}</a></p>
//             <p>PhoneNo : ${prof.Phoneno}</p>
//         </div>
//     `;
//     facultyContainer.appendChild(card);
//   });
// }

// renderFaculty(professors);

// document.getElementById("searchbox").addEventListener("input", function() {
//   const query = this.value.toLowerCase();
//   const filtered = professors.filter(prof =>
//     prof.Name.toLowerCase().includes(query) || prof.Designation.toLowerCase().includes(query)
//   );
//   renderFaculty(filtered);
// });
