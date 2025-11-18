 const data = {
            science: {
                engineering: [
                    { title: "Software Dev", path: "B.Tech CS/IT → Projects → Job", salary: "₹3L–₹15L" },
                    { title: "Mechanical Engg", path: "B.Tech Mech → Internship → Job", salary: "₹3L–₹10L" },
                    { title: "Civil Engg", path: "B.Tech Civil → Site Work → Job", salary: "₹3L–₹9L" },
                    { title: "Electrical Engg", path: "B.Tech Electrical → Internship → Job", salary: "₹3L–₹10L" },
                    { title: "ENTC Engg", path: "B.Tech ENTC → Embedded/IT Job", salary: "₹3L–₹12L" },
                    { title: "AI/ML Engg", path: "B.Tech + Python/AI → Job", salary: "₹6L–₹30L" },
                    { title: "Data Analyst", path: "B.Tech + SQL/Python → Job", salary: "₹4L–₹12L" },
                    { title: "Robotics Engg", path: "B.Tech → Robotics → Job", salary: "₹5L–₹15L" },
                    { title: "Chemical Engg", path: "B.Tech Chem → Industry", salary: "₹3.5L–₹11L" },
                    { title: "Marine Engg", path: "B.Tech Marine → Ship Job", salary: "₹6L–₹20L" },
                    { title: "Petroleum Engg", path: "B.Tech Petro → Oil Job", salary: "₹6L–₹25L" },
                    { title: "Mining Engg", path: "B.Tech Mining → Job", salary: "₹4L–₹12L" },

                ],

                medical: [
                    { title: "Doctor (MBBS)", path: "NEET → MBBS → Internship → Job", salary: "₹8L–₹25L" },
                    { title: "Dentist (BDS)", path: "NEET → BDS → Practice", salary: "₹4L–₹15L" },
                    { title: "Ayurveda (BAMS)", path: "NEET → BAMS → Practice", salary: "₹3L–₹10L" },
                    { title: "Homeopathy (BHMS)", path: "NEET → BHMS → Clinic", salary: "₹3L–₹8L" },
                    { title: "Veterinary (BVSc)", path: "NEET → BVSc → Animal Job", salary: "₹4L–₹12L" },
                    { title: "Pharmacist", path: "B.Pharm → Internship → Job", salary: "₹3L–₹10L" },
                    { title: "Nurse", path: "B.Sc Nursing → Internship → Job", salary: "₹2.5L–₹8L" },
                    { title: "Optometrist", path: "B.Optom → Eye Clinic", salary: "₹3L–₹9L" },
                    { title: "Lab Scientist", path: "BMLT → Research", salary: "₹3L–₹8L" },

                ],

                research: [
                    { title: "Physicist", path: "BSc → MSc → PhD → Research", salary: "₹4L–₹20L" },
                    { title: "Chemist", path: "BSc → MSc → PhD → R&D", salary: "₹4L–₹15L" },
                    { title: "Biologist", path: "BSc → MSc → PhD → Lab Job", salary: "₹3.5L–₹15L" },
                    { title: "AI Researcher", path: "B.Tech → PhD → AI Lab", salary: "₹10L–₹35L" },
                    { title: "Data Scientist", path: "BSc/B.Tech → MSc/PhD → Research", salary: "₹6L–₹20L" },
                    { title: "Material Scientist", path: "B.Tech/BSc → PhD → DRDO", salary: "₹5L–₹20L" },
                    { title: "Climate Analyst", path: "Env Sci → MSc → NGO", salary: "₹4L–₹12L" },

                ]
            }
            ,
            commerce: {
                accounting_finance: [
                    { title: "CA", path: "12th → CA → Job", salary: "₹6L–₹25L" },
                    { title: "CMA", path: "12th → CMA → Job", salary: "₹5L–₹15L" },
                    { title: "CS", path: "12th → CS → Internship → Job", salary: "₹4L–₹12L" },
                    { title: "B.Com", path: "B.Com → Spec. → Job/PG", salary: "₹2.5L–₹8L" },
                    { title: "BAF", path: "BAF → Internship → Job", salary: "₹3L–₹10L" },
                    { title: "BBI", path: "BBI → Bank Job/MBA", salary: "₹3L–₹9L" }
                ],

                business_management: [
                    { title: "BBA", path: "BBA → MBA → Job", salary: "₹4L–₹25L" },
                    { title: "BBM/BMS", path: "BMS → MBA/Job", salary: "₹3L–₹12L" },
                    { title: "MBA", path: "UG → CAT/MBA → Placement", salary: "₹7L–₹30L+" },
                    { title: "Entrepreneur", path: "BBA/B.Com + Skills → Startup", salary: "Varies" }
                ],

                law: [
                    { title: "Lawyer", path: "12th → LLB → Bar → Practice", salary: "₹4L–₹20L" },
                    { title: "Legal Advisor", path: "LLB + Internship → Firm", salary: "₹6L–₹25L" }
                ],
                economics_statistics: [
                    { title: "Economist", path: "BA/BSc Eco → MA → Job", salary: "₹5L–₹15L" },
                    { title: "Statistician", path: "BSc → MSc → Analytics", salary: "₹4L–₹12L" },
                    { title: "Actuary", path: "B.Com → Exams → Job", salary: "₹8L–₹30L" }
                ],
                commerce_tech: [
                    { title: "BCA", path: "BCA → MCA → IT Job", salary: "₹4L–₹15L" },
                    { title: "Data Analyst", path: "B.Com + Skills → Job", salary: "₹4L–₹12L" },
                    { title: "Digital Marketer", path: "Any UG + Course → Job", salary: "₹3L–₹12L" }
                ]
            }
            ,
            arts: {
                civil_services: [
                    { title: "IAS/IPS Officer", path: "Any UG → UPSC → Exam", salary: "₹8L–₹25L" },
                    { title: "State PSC Officer", path: "Any UG → MPSC/State PSC → Exam", salary: "₹6L–₹18L" }
                ],

                psychology_socialwork: [
                    { title: "Psychologist", path: "BA Psych → MA/MPhil → Practice", salary: "₹4L–₹15L" },
                    { title: "Social Worker", path: "BSW/MSW → NGO/Govt", salary: "₹3L–₹10L" },
                    { title: "Counselor", path: "BA Psych + Diploma → Job", salary: "₹3L–₹9L" }
                ],

                journalism_masscomm: [
                    { title: "Journalist", path: "BA Journ → Internship → Job", salary: "₹3L–₹12L" },
                    { title: "TV/Radio Presenter", path: "Mass Comm → Internship → Job", salary: "₹3L–₹10L" },
                    { title: "Content Writer", path: "BA Eng/Journ → Portfolio → Job", salary: "₹3L–₹9L" }
                ],

                design_fashion: [
                    { title: "Fashion Designer", path: "NIFT/NID → Degree → Brand", salary: "₹4L–₹15L" },
                    { title: "Interior Designer", path: "BA Interior → Internship → Projects", salary: "₹3L–₹12L" },
                    { title: "Graphic Designer", path: "Any UG + Graphic Course → Job", salary: "₹3L–₹10L" }
                ],

                education: [
                    { title: "School Teacher", path: "BA + B.Ed → TET/CTET", salary: "₹3L–₹9L" },
                    { title: "Professor", path: "BA → MA → NET/PhD", salary: "₹6L–₹20L" }
                ],

                law: [
                    { title: "Lawyer", path: "BA LLB → Bar Exam", salary: "₹4L–₹20L" },
                    { title: "Judge", path: "LLB → Judicial Exam", salary: "₹10L–₹25L" }
                ],

                languages_translation: [
                    { title: "Translator", path: "BA Lang → MA → Job", salary: "₹3L–₹10L" },
                    { title: "Interpreter", path: "Lang Course + Cert", salary: "₹4L–₹12L" }
                ],

                performing_arts: [
                    { title: "Actor", path: "Drama School → Auditions", salary: "Varies" },
                    { title: "Musician", path: "BA Music/Private → Online/Live", salary: "Varies" },
                    { title: "Dancer", path: "Training → Performances", salary: "₹3L–₹12L" }
                ]
            }


        };

        function showBranches() {
            const stream = document.getElementById("streamSelect").value;
            const branchSelect = document.getElementById("branchSelect");
            const careerOutput = document.getElementById("careerOutput");

            branchSelect.innerHTML = '<option value="">-- Select Branch --</option>';
            careerOutput.innerHTML = '';

            if (data[stream]) {
                Object.keys(data[stream]).forEach(branch => {
                    const option = document.createElement("option");
                    option.value = branch;
                    option.text = branch.charAt(0).toUpperCase() + branch.slice(1);
                    branchSelect.appendChild(option);
                });
            }
            
        }

        function showCareers() {
            const stream = document.getElementById("streamSelect").value;
            const branch = document.getElementById("branchSelect").value;
            const careerOutput = document.getElementById("careerOutput");

            careerOutput.innerHTML = "";

            if (data[stream] && data[stream][branch]) {
                data[stream][branch].forEach(career => {
                    const div = document.createElement("div");
                    div.innerHTML = `<strong>${career.title}</strong><br>Path: ${career.path}<br>Salary: ${career.salary}`;
                    careerOutput.appendChild(div);
                });
            }
        }