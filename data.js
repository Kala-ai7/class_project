// Данные всех учеников 2025/2026 учебный год
const studentsData = [
    // ==================== 8А КЛАСС (24 ученика) ====================
    {
        id: 1,
        class: "8а",
        lastName: "Айдарбек",
        firstName: "Нұрбек",
        photo: "assets/photos/8a_nurbek.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "14"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 2,
        class: "8а",
        lastName: "Алибай",
        firstName: "Алихан",
        photo: "assets/photos/8a_alihan.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "*",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Химия,биология пәні бойынша олимпиада",
            subject: "Химия,биология",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_alihan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_alihan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 3,
        class: "8а",
        lastName: "Амангелді",
        firstName: "Ерасыл",
        photo: "assets/photos/8a_erasyl.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "10"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Физика,космос пәні бойынша олимпиада",
            subject: "Физика,космос",
            place: "2-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_erasyl_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_erasyl_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 4,
        class: "8а",
        lastName: "Ахмедин",
        firstName: "Зура",
        photo: "assets/photos/8a_zura.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "*",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 5,
        class: "8а",
        lastName: "Болат",
        firstName: "Бауыржан",
        photo: "assets/photos/8a_bauirzhan.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 6,
        class: "8а",
        lastName: "Еділхан",
        firstName: "Аяулым",
        photo: "assets/photos/8a_ayaulym.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Физика пәні бойынша олимпиада",
            subject: "Физика",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_ayaulym_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_ayaulym_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 7,
        class: "8а",
        lastName: "Ералиев",
        firstName: "Амир",
        photo: "assets/photos/8a_amir.jpg",
        birthDate: "",
        tests: {
            cattell: "14",
            torrens: "*",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Орыс тілі мен әдебиет пәні бойынша олимпиада",
            subject: "Орыс тілі мен әдебиет",
            place: "Грамота",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_amir_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_amir_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 8,
        class: "8а",
        lastName: "Жайнақ",
        firstName: "Ақжан",
        photo: "assets/photos/8a_aqzhan.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "9"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 9,
        class: "8а",
        lastName: "Жарылқасын",
        firstName: "Нұртілеу",
        photo: "assets/photos/8a_nurtileu.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "10"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Математика пәні бойынша олимпиада",
            subject: "Математика",
            place: "3-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_nurtileu_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_nurtileu_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 10,
        class: "8а",
        lastName: "Жұмағали",
        firstName: "Балзия",
        photo: "assets/photos/8a_balziya.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Технология және өмір бойынша олимпиада",
            subject: "Технология және өмір",
            place: "3-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_balzia_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_balzia_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 11,
        class: "8а",
        lastName: "Қанатбек",
        firstName: "Дінмұхамед",
        photo: "assets/photos/8a_dinmukhamed.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Ағылшын тілі пәні бойынша олимпиада",
            subject: "Ағылшын тілі",
            place: "2-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_dinmuhammad_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_dinmuhammad_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 12,
        class: "8а",
        lastName: "Құралбек",
        firstName: "Дарын",
        photo: "assets/photos/8a_daryn.jpg",
        birthDate: "",
        tests: {
            cattell: "5",
            torrens: "-",
            digital: "4"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 13,
        class: "8а",
        lastName: "Қыдырбек",
        firstName: "Бекзат",
        photo: "assets/photos/8a_bekzat.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "*",
            digital: "14"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Химия,биология пәні бойынша олимпиада",
            subject: "Химия,биология",
            place: "3-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_bekzat_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_bekzat_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 14,
        class: "8а",
        lastName: "Нурсеит",
        firstName: "Аслан",
        photo: "assets/photos/8a_aslan.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "9"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Жалпы білім беретін піндер бойынша олимпиада",
            subject: "Жалпы білім беретін піндер",
            place: "Грамота",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_aslan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_aslan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 15,
        class: "8а",
        lastName: "Пықыбай",
        firstName: "Нұрхан",
        photo: "assets/photos/8a_nurhan.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Жалпы білім беретін пәндер бойынша олимпиада",
            subject: "Жалпы білім беретін пәндер",
            place: "Грамата",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_nurhan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_nurhan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 16,
        class: "8а",
        lastName: "Рысбай",
        firstName: "Айғаным",
        photo: "assets/photos/8a_aiganim.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "17"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Ағылшын тілі пәні бойынша олимпиада",
            subject: "Ағылшын тілі",
            place: "2-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_aiganim_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_aiganim_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 17,
        class: "8а",
        lastName: "Сабитғали",
        firstName: "Әдемі",
        photo: "assets/photos/8a_adema.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 18,
        class: "8а",
        lastName: "Самиев",
        firstName: "Динмухамед",
        photo: "assets/photos/8a_dinmuhamed.jpg",
        birthDate: "",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Технология және өмір бойынша олимпиада",
            subject: "Технология және өмір",
            place: "3-орын",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_dinmuhamed_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_dinmuhamed_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 19,
        class: "8а",
        lastName: "Сейдгали",
        firstName: "Диас",
        photo: "assets/photos/8a_dias.jpg",
        birthDate: "",
        tests: {
            cattell: "10",
            torrens: "*",
            digital: "18"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Орыс тілі мен әдебиет пәні бойынша олимпиада",
            subject: "Орыс тілі мен әдебиет",
            place: "Терен білімімен ерекшеленгені үшін",
            year: "2024",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_dias_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_dias_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 20,
        class: "8а",
        lastName: "Тлеп",
        firstName: "Мадияр",
        photo: "assets/photos/8a_madiar.jpg",
        birthDate: "",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 21,
        class: "8а",
        lastName: "Төрекелді",
        firstName: "Жансерік",
        photo: "assets/photos/8a_janseric.jpg",
        birthDate: "",
        tests: {
            cattell: "9",
            torrens: "-",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Информатика пәні бойынша олимпиада",
            subject: "Информатика",
            place: "2-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_janseric_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_janseric_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 22,
        class: "8а",
        lastName: "Тұралы",
        firstName: "Нұрғиса",
        photo: "assets/photos/8a_nurgisa.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "*",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 23,
        class: "8а",
        lastName: "Тұрсынбай",
        firstName: "Бексұлтан",
        photo: "assets/photos/8a_beksultan.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "7"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            },
        ],
        clubs: [],
        sports: []
    },
    {
        id: 24,
        class: "8а",
        lastName: "Үсіпбек",
        firstName: "Айсен",
        photo: "assets/photos/8a_aisen.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "*",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },

    // ==================== 8Б КЛАСС (26 учеников) ====================
    {
        id: 25,
        class: "8б",
        lastName: "Алмазқызы",
        firstName: "Айару",
        photo: "assets/photos/8b_алмазқызы_айару.jpg",
        birthDate: "",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
             {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 26,
        class: "8б",
        lastName: "Амантай",
        firstName: "Ансар",
        photo: "assets/photos/8b_ansar.jpg",
        birthDate: "18.01.2012",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            },
            
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 27,
        class: "8б",
        lastName: "Аралбек",
        firstName: "Дінмұхамед",
        photo: "assets/photos/8b_dinmuhamed.jpg",
        birthDate: "12.10.2011",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "14"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 28,
        class: "8б",
        lastName: "Асқар",
        firstName: "Шерхан",
        photo: "assets/photos/8b_sherhan.jpg",
        birthDate: "04.06.2011",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 29,
        class: "8б",
        lastName: "Әділбек",
        firstName: "Даниял",
        photo: "assets/photos/8b_danial.jpg",
        birthDate: "20.10.2011",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "14"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 30,
        class: "8б",
        lastName: "Байғанинұлы",
        firstName: "Наркескен",
        photo: "assets/photos/8b_narkesken.jpg",
        birthDate: "29.12.2012",
        tests: {
            cattell: "10",
            torrens: "*",
            digital: "16"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 31,
        class: "8б",
        lastName: "Бекболат",
        firstName: "Қадыржан",
        photo: "assets/photos/8b_qadirjan.jpg",
        birthDate: "18.01.2012",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 32,
        class: "8б",
        lastName: "Ерғали",
        firstName: "Инджу",
        photo: "assets/photos/8b_inju.jpg",
        birthDate: "22.11.2011",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 33,
        class: "8б",
        lastName: "Жаксылық",
        firstName: "Бектұрсын",
        photo: "assets/photos/8b_bectursun.jpg",
        birthDate: "25.01.2012",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 34,
        class: "8б",
        lastName: "Жандарбек",
        firstName: "Қарақат",
        photo: "assets/photos/8b_qaraqat.jpg",
        birthDate: "07.02.2012",
        tests: {
            cattell: "13",
            torrens: "0",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 35,
        class: "8б",
        lastName: "Жуманалиев",
        firstName: "Дастан",
        photo: "assets/photos/8b_dastan.jpg",
        birthDate: "04.09.2011",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "16"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 36,
        class: "8б",
        lastName: "Ислам",
        firstName: "Ақбота",
        photo: "assets/photos/8b_aqbota.jpg",
        birthDate: "18.02.2012",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "9"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 37,
        class: "8б",
        lastName: "Қайрат",
        firstName: "Алина",
        photo: "assets/photos/8b_alina.jpg",
        birthDate: "17.02. 2012",
        tests: {
            cattell: "14",
            torrens: "*",
            digital: "16"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 38,
        class: "8б",
        lastName: "Лес",
        firstName: "Мирас",
        photo: "assets/photos/8b_miras.jpg",
        birthDate: "05.04.2012",
        tests: {
            cattell: "13",
            torrens: "*",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 39,
        class: "8б",
        lastName: "Мырзахан",
        firstName: "Нұрали",
        photo: "assets/photos/8b_nurali.jpg",
        birthDate: "09.07.2012",
        tests: {
            cattell: "14",
            torrens: "0",
            digital: "7"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 40,
        class: "8б",
        lastName: "Ниязбек",
        firstName: "Амир",
        photo: "assets/photos/8b_amir.jpg",
        birthDate: "15.08.2012",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 41,
        class: "8б",
        lastName: "Нұрбекұлы",
        firstName: "Мұхаммед",
        photo: "assets/photos/8b_muhammed.jpg",
        birthDate: "08.06.2012",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 42,
        class: "8б",
        lastName: "Нұрмахан",
        firstName: "Айсу",
        photo: "assets/photos/8b_aisu.jpg",
        birthDate: "13.08.2012",
        tests: {
            cattell: "13",
            torrens: "*",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 43,
        class: "8б",
        lastName: "Ордабай",
        firstName: "Нұрназар",
        photo: "assets/photos/8b_nurnazar.jpg",
        birthDate: "21.10.2011",
        tests: {
            cattell: "13",
            torrens: "0",
            digital: "10"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 44,
        class: "8б",
        lastName: "Оспанов",
        firstName: "Альнур",
        photo: "assets/photos/8b_alnur.jpg",
        birthDate: "25.07.2012",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "18"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 45,
        class: "8б",
        lastName: "Рахманберді",
        firstName: "Кәусәр",
        photo: "assets/photos/8b_kausar.jpg",
        birthDate: "14.09.2011",
        tests: {
            cattell: "9",
            torrens: "*",
            digital: "18"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 46,
        class: "8б",
        lastName: "Садық",
        firstName: "Әділет",
        photo: "assets/photos/8b_adilet.jpg",
        birthDate: "04.06.2011",
        tests: {
            cattell: "14",
            torrens: "*",
            digital: "8"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 47,
        class: "8б",
        lastName: "Тұрлыбек",
        firstName: "Арна",
        photo: "assets/photos/8b_arna.jpg",
        birthDate: "16.12.2011",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 48,
        class: "8б",
        lastName: "Тұрмаханбет",
        firstName: "Ерік",
        photo: "assets/photos/8b_erik.jpg",
        birthDate: "17.04.2012",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 49,
        class: "8б",
        lastName: "Тұрысбек",
        firstName: "Дәулет",
        photo: "assets/photos/8b_dawlet.jpg",
        birthDate: "31.05.2012",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 50,
        class: "8б",
        lastName: "Юсуп",
        firstName: "Нұрсат",
        photo: "assets/photos/8b_nursat.jpg",
        birthDate: "13.01.2012",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },

    // ==================== 8В КЛАСС (18 учеников) ====================
    {
        id: 51,
        class: "8в",
        lastName: "Абдулла",
        firstName: "Гүлсезім",
        photo: "assets/photos/8c_gulsezim.jpg",
        birthDate: "11.02.2012",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 52,
        class: "8в",
        lastName: "Амангелді",
        firstName: "Мирас",
        photo: "assets/photos/8c_miras.jpg",
        birthDate: "21.10.2011",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "18"
        },
        performance: {},
        competitions: [],
        olympiads: [
            {
            name: "Қазақстан тарихы пәні бойынша олимпиада",
            subject: "Қазақстан тарихы",
            place: "3-орын",
            year: "2025",
            level: "Облыстық",
            certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
            // ДОБАВЬТЕ ЭТУ СТРОКУ:
            link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
            }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 53,
        class: "8в",
        lastName: "Әсен",
        firstName: "Мейірлан",
        photo: "assets/photos/8c_meirlan.jpg",
        birthDate: "14.07.2012",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "12"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 54,
        class: "8в",
        lastName: "Бердибеков",
        firstName: "Шерхан",
        photo: "assets/photos/8c_sherhan.jpg",
        birthDate: "26.11.2012",
        tests: {
            cattell: "13",
            torrens: "*",
            digital: "14"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 55,
        class: "8в",
        lastName: "Бердықұл",
        firstName: "Ердәулет",
        photo: "assets/photos/8c_erdaulet.jpg",
        birthDate: "22.12.2011",
        tests: {
            cattell: "11",
            torrens: "0",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 56,
        class: "8в",
        lastName: "Болат",
        firstName: "Мерей",
        photo: "assets/photos/8c_merey.jpg",
        birthDate: "29.10.2011",
        tests: {
            cattell: "14",
            torrens: "-",
            digital: "10"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 57,
        class: "8в",
        lastName: "Иргебай",
        firstName: "Жания",
        photo: "assets/photos/8c_jania.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "*",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 58,
        class: "8в",
        lastName: "Күзен",
        firstName: "Айғаным",
        photo: "assets/photos/8c_aiganim.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "8"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 59,
        class: "8в",
        lastName: "Мұрат",
        firstName: "Нұрайым",
        photo: "assets/photos/8c_nuraim.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "8"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 60,
        class: "8в",
        lastName: "Мықтыбек",
        firstName: "Батыр",
        photo: "assets/photos/8c_batyr.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 61,
        class: "8в",
        lastName: "Нұрлан",
        firstName: "Баян",
        photo: "assets/photos/8c_bayan.jpg",
        birthDate: "",
        tests: {
            cattell: "0",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 62,
        class: "8в",
        lastName: "Ратбек",
        firstName: "Амина",
        photo: "assets/photos/8c_amina.jpg",
        birthDate: "",
        tests: {
            cattell: "14",
            torrens: "*",
            digital: "13"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 63,
        class: "8в",
        lastName: "Рахман",
        firstName: "Арнұр",
        photo: "assets/photos/8c_arnur.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "15"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 64,
        class: "8в",
        lastName: "Сейтбек",
        firstName: "Аяна",
        photo: "assets/photos/8c_aiana.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "-",
            digital: "17"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 65,
        class: "8в",
        lastName: "Тайтөлеу",
        firstName: "Адема",
        photo: "assets/photos/8c_adema.jpg",
        birthDate: "",
        tests: {
            cattell: "11",
            torrens: "-",
            digital: "11"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 66,
        class: "8в",
        lastName: "Төлеген",
        firstName: "Алдияр",
        photo: "assets/photos/8c_aldiar.jpg",
        birthDate: "",
        tests: {
            cattell: "12",
            torrens: "*",
            digital: "0"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 67,
        class: "8в",
        lastName: "Үрназар",
        firstName: "Жанайым",
        photo: "assets/photos/8c_janayym.jpg",
        birthDate: "",
        tests: {
            cattell: "0",
            torrens: "0",
            digital: "16"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    },
    {
        id: 68,
        class: "8в",
        lastName: "Шырынхан",
        firstName: "Мирас",
        photo: "assets/photos/8c_mirass.jpg",
        birthDate: "",
        tests: {
            cattell: "13",
            torrens: "-",
            digital: "18"
        },
        performance: {},
        competitions: [],
        olympiads: [
        {
        name: "Қазақстан тарихы пәні бойынша олимпиада",
        subject: "Қазақстан тарихы",
        place: "3-орын",
        year: "2025",
        level: "Облыстық",
        certificate: "certificate/olimpiad/8a_beksultan_Olimp.jpg",
        // ДОБАВЬТЕ ЭТУ СТРОКУ:
        link: "certificate/olimpiad/8a_beksultan_Olimp.jpg"
        }
        ],
        clubs: [],
        sports: []
    }
];