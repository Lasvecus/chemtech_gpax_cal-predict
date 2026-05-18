// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from "react";
import Tesseract from "tesseract.js";
import {
  Calculator,
  BookOpen,
  GraduationCap,
  RefreshCw,
  Info,
  Calendar,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Target,
  Save,
  CheckCircle,
  AlertTriangle,
  UploadCloud,
  Loader2,
  X
} from "lucide-react";

const App = () => {
  const defaultSemesters = [
    {
      id: "y1s1",
      title: "ปี 1 ภาคการศึกษาที่ 1 (1/2024)",
      isHistoric: true,
      isOpen: false,
      courses: [
        { id: "1_1", code: "2301107", name: "CALCULUS I", credits: 3.0, grade: "" },
        { id: "1_2", code: "2302113", name: "GEN CHEM LAB", credits: 1.0, grade: "" },
        { id: "1_3", code: "2302161", name: "GEN CHEM", credits: 3.0, grade: "" },
        { id: "1_4", code: "2304103", name: "GEN PHYS I", credits: 3.0, grade: "" },
        { id: "1_5", code: "2304183", name: "GEN PHYS LAB I", credits: 1.0, grade: "" },
        { id: "1_6", code: "2306101", name: "INTRO CHEM ENG", credits: 1.0, grade: "" },
        { id: "1_8", code: "5500111", name: "EXP ENG I", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y1s2",
      title: "ปี 1 ภาคการศึกษาที่ 2 (2/2024)",
      isHistoric: true,
      isOpen: false,
      courses: [
        { id: "12_1", code: "2103102", name: "ENG DRAWING", credits: 3.0, grade: "" },
        { id: "12_3", code: "2301170", name: "COMP PROG", credits: 3.0, grade: "" },
        { id: "12_4", code: "2304104", name: "GEN PHYS II", credits: 3.0, grade: "" },
        { id: "12_5", code: "2304184", name: "GEN PHYS LAB II", credits: 1.0, grade: "" },
        { id: "12_6", code: "2306102", name: "CHEM CHEM ENG", credits: 3.0, grade: "" },
        { id: "12_7", code: "5500112", name: "EXP ENG II", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y1ss",
      title: "ปี 1 ภาคฤดูร้อน (Summer/2024)",
      isHistoric: true,
      isOpen: false,
      courses: [
        { id: "1s_1", code: "0201255", name: "ICT STRATEGIC MGT", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y2s1",
      title: "ปี 2 ภาคการศึกษาที่ 1 (1/2025)",
      isHistoric: true,
      isOpen: false,
      courses: [
        { id: "21_1", code: "2301108", name: "CALCULUS II", credits: 3.0, grade: "" },
        { id: "21_2", code: "2302270", name: "ORG CHEM", credits: 3.0, grade: "" },
        { id: "21_3", code: "2306203", name: "MAT ENERGY BAL", credits: 4.0, grade: "" },
        { id: "21_4", code: "2306206", name: "CHEM ENG THERMO I", credits: 3.0, grade: "" },
        { id: "21_5", code: "2306214", name: "EXP DES CHEM ENG", credits: 3.0, grade: "" },
        { id: "21_6", code: "2306251", name: "PHYSCHEM MEAS", credits: 1.0, grade: "" },
        { id: "21_7", code: "2306313", name: "STR/PROP MAT", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y2s2",
      title: "ปี 2 ภาคการศึกษาที่ 2 (2/2025)",
      isHistoric: false,
      isOpen: true,
      courses: [
        { id: "22_1", code: "2103213", name: "ENG MECHANICS I", credits: 3.0, grade: "" },
        { id: "22_2", code: "2301312", name: "DIFF EQUATIONS", credits: 3.0, grade: "" },
        { id: "22_3", code: "2306207", name: "CHEM ENG THERMO II", credits: 3.0, grade: "" },
        { id: "22_4", code: "2306261", name: "UNIT OP LAB I", credits: 1.0, grade: "" },
        { id: "22_5", code: "2306331", name: "MOMENTUM TRANSFER", credits: 3.0, grade: "" },
        { id: "22_6", code: "3900106", name: "SP ACT-BADMINTON", credits: 1.0, grade: "" },
        { id: "22_7", code: "3900110", name: "SP ACT-GOLF", credits: 1.0, grade: "" },
        { id: "22_8", code: "5500204", name: "EAP I", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y3s1",
      title: "ปี 3 ภาคการศึกษาที่ 1 (1/2026)",
      isHistoric: false,
      isOpen: false,
      courses: [
        { id: "31_1", code: "2102391", name: "ELEC ENG I", credits: 3.0, grade: "" },
        { id: "31_2", code: "2102392", name: "ELEC ENG LAB I", credits: 1.0, grade: "" },
        { id: "31_3", code: "2306307", name: "CHEM KINETICS DES", credits: 3.0, grade: "" },
        { id: "31_4", code: "2306321", name: "PETROLEUM TECH", credits: 3.0, grade: "" },
        { id: "31_5", code: "2306335", name: "APP MATH CHEM ENG", credits: 3.0, grade: "" },
        { id: "31_6", code: "2306336", name: "HEAT MASS TRANS", credits: 3.0, grade: "" },
        { id: "31_7", code: "2306362", name: "UNIT OP LAB II", credits: 1.0, grade: "" },
        { id: "31_8", code: "5500496", name: "COMM SCI TECH", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y3s2",
      title: "ปี 3 ภาคการศึกษาที่ 2 (2/2026)",
      isHistoric: false,
      isOpen: false,
      courses: [
        { id: "32_1", code: "2306316", name: "การประยุกต์คอมพิวเตอร์สำหรับอุตสาหกรรมเคมี", credits: 3.0, grade: "" },
        { id: "32_2", code: "2306320", name: "การแยกลำดับขั้นแบบสมดุล", credits: 3.0, grade: "" },
        { id: "32_3", code: "2306363", name: "ปฏิบัติการเฉพาะหน่วย 3", credits: 1.0, grade: "" },
        { id: "32_4", code: "2306399", name: "การเสนอโครงงาน", credits: 1.0, grade: "" },
        { id: "32_5", code: "2306411", name: "เศรษฐศาสตร์อุตสาหกรรมการผลิต", credits: 3.0, grade: "" },
        { id: "32_6", code: "2306417", name: "พลศาสตร์และการควบคุมกระบวนการ", credits: 3.0, grade: "" },
        { id: "32_7", code: "2306424", name: "การควบคุมมลภาวะสำหรับอุตสาหกรรมเคมี", credits: 3.0, grade: "" },
        { id: "32_8", code: "2306467", name: "ความปลอดภัยในกระบวนการเคมี", credits: 3.0, grade: "" },
        { id: "32_9", code: "2306490", name: "สัมมนา", credits: 1.0, grade: "" },
      ],
    },
    {
      id: "y4s1",
      title: "ปี 4 ภาคการศึกษาที่ 1 (1/2027)",
      isHistoric: false,
      isOpen: false,
      courses: [
        { id: "41_1", code: "2306415", name: "กระบวนการชีวภาพสำหรับอุตสาหกรรมเคมี", credits: 3.0, grade: "" },
        { id: "41_2", code: "2306416", name: "เทคโนโลยีการจัดการระบบ", credits: 3.0, grade: "" },
        { id: "41_3", code: "2306420", name: "การออกแบบแคปสโตนกระบวนการและโรงงานอุตสาหกรรมเคมี", credits: 3.0, grade: "" },
        { id: "41_4", code: "2306480", name: "สอบรวบยอด", credits: 0.0, grade: "" },
        { id: "41_5", code: "2306492", name: "ฝึกงานในอุตสาหกรรม", credits: 0.0, grade: "" },
        { id: "41_6", code: "2306493", name: "ทัศนศึกษาโรงงานอุตสาหกรรม", credits: 0.0, grade: "" },
        { id: "41_7", code: "", name: "วิชาเลือกสาขาวิชา", credits: 3.0, grade: "" },
        { id: "41_8", code: "", name: "วิชาเลือกหมวดวิชาศึกษาทั่วไป", credits: 3.0, grade: "" },
        { id: "41_9", code: "", name: "วิชาเลือกหมวดวิชาศึกษาทั่วไป (กลุ่มพิเศษ)", credits: 3.0, grade: "" },
        { id: "41_10", code: "", name: "วิชาเลือกเสรี", credits: 3.0, grade: "" },
      ],
    },
    {
      id: "y4s2",
      title: "ปี 4 ภาคการศึกษาที่ 2 (2/2027)",
      isHistoric: false,
      isOpen: false,
      courses: [
        { id: "42_1", code: "2306497", name: "โครงงานวิทยาศาสตร์", credits: 4.0, grade: "" },
      ],
    },
  ];

  const gradePoints = {
    A: 4.0, "B+": 3.5, B: 3.0, "C+": 2.5, C: 2.0, "D+": 1.5, D: 1.0, F: 0.0,
    S: null, U: null, W: null,
  };

  const [semesters, setSemesters] = useState(() => {
    const saved = localStorage.getItem("chula_academic_planner_public");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return defaultSemesters; }
    }
    return defaultSemesters;
  });

  const [targetGPAX, setTargetGPAX] = useState(2.75);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const fileInputRef = useRef(null);

  // States สำหรับ Modal จัดการ W
  const [showWModal, setShowWModal] = useState(false);
  const [wCoursesToPlace, setWCoursesToPlace] = useState([]);
  const [wPlacements, setWPlacements] = useState({});

  useEffect(() => {
    localStorage.setItem("chula_academic_planner_public", JSON.stringify(semesters));
  }, [semesters]);

  const triggerNotification = (msg) => {
    setNotificationMessage(msg);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  const toggleSemester = (id) => {
    setSemesters(semesters.map((sem) => (sem.id === id ? { ...sem, isOpen: !sem.isOpen } : sem)));
  };

  const handleUpdateSemesterTitle = (semesterId, newTitle) => {
    setSemesters(semesters.map((sem) => (sem.id === semesterId ? { ...sem, title: newTitle } : sem)));
  };

  const handleAddSemester = () => {
    const newSem = {
      id: `sem_${Date.now()}`,
      title: `ภาคเรียนจำลองใหม่`,
      isHistoric: false,
      isOpen: true,
      courses: [],
    };
    setSemesters([...semesters, newSem]);
    triggerNotification("เพิ่มภาคเรียนจำลองสำเร็จ");
  };

  const handleRemoveSemester = (semesterId) => {
    setSemesters(semesters.filter((sem) => sem.id !== semesterId));
    triggerNotification("ลบภาคเรียนสำเร็จ");
  };

  const handleAddCourse = (semesterId) => {
    const newCourse = {
      id: `course_${Date.now()}`,
      code: "",
      name: "วิชาจำลองใหม่",
      credits: 3.0,
      grade: "",
    };
    setSemesters(
      semesters.map((sem) => {
        if (sem.id === semesterId) {
          return { ...sem, courses: [...sem.courses, newCourse], isOpen: true };
        }
        return sem;
      })
    );
  };

  const handleRemoveCourse = (semesterId, courseId) => {
    setSemesters(
      semesters.map((sem) =>
        sem.id === semesterId ? { ...sem, courses: sem.courses.filter((c) => c.id !== courseId) } : sem
      )
    );
  };

  const handleUpdateCourse = (semesterId, courseId, field, value) => {
    setSemesters(
      semesters.map((sem) => {
        if (sem.id === semesterId) {
          return {
            ...sem,
            courses: sem.courses.map((course) => (course.id === courseId ? { ...course, [field]: value } : course)),
          };
        }
        return sem;
      })
    );
  };

  const handleReset = () => {
    if (window.confirm("มึงกดรีเซ็ตมึงแน่ใจแล้วใช่มั้ย ข้อมูลหายหมดนะอย่ามาโทษกุนะ")) {
      setSemesters(defaultSemesters);
      localStorage.removeItem("chula_academic_planner_public");
      triggerNotification("รีเซ็ตกระดานใหม่ทั้งหมดแล้ว");
    }
  };

  // 🔥 อัปเกรดระบบอ่านรูปรอบที่ 5: อัปเดตแบบ Merge เพื่อไม่ให้วิชาเดิมหาย + ดัก C+ แม่นยำ 100%
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsOcrProcessing(true);
    triggerNotification("อ่านแป๊ปปปปปปปปปปปปปป");

    try {
      const result = await Tesseract.recognize(file, "eng");
      const text = result.data.text;
      const lines = text.split("\n");

      let currentYear = null;
      let activeSemesterId = null;
      const detectedSemestersSet = new Set();
      const scannedCoursesBySemester = {}; 
      const validGrades = ["A", "B+", "B", "C+", "C", "D+", "D", "F", "S", "U", "W"];

      lines.forEach((line) => {
        // แก้ไขวรรคผิดและตัวอักษรเพี้ยน: B + หรือ C t ให้กลายเป็น B+ และ C+
        const cleanLine = line.replace(/([A-DF])\s*(\+|t|4)\b/gi, '$1+').trim();
        const upperLine = cleanLine.toUpperCase();

        const yearMatch = upperLine.match(/\b(202[4-7]|256[7-9]|2570)\b/);
        if (yearMatch) {
          const parsedYear = parseInt(yearMatch[0]);
          currentYear = parsedYear > 2500 ? parsedYear - 543 : parsedYear; 
        }

        let detectedSemType = null;
        if (upperLine.includes("FIRST") || upperLine.includes("1ST") || upperLine.includes("1/")) {
          detectedSemType = "s1";
        } else if (upperLine.includes("SECOND") || upperLine.includes("2ND") || upperLine.includes("2/")) {
          detectedSemType = "s2";
        } else if (upperLine.includes("SUMMER")) {
          detectedSemType = "ss";
        }

        if (currentYear && detectedSemType) {
          let semId = null;
          if (currentYear === 2024) semId = detectedSemType === "ss" ? "y1ss" : `y1${detectedSemType}`;
          else if (currentYear === 2025) semId = `y2${detectedSemType}`;
          else if (currentYear === 2026) semId = `y3${detectedSemType}`;
          else if (currentYear === 2027) semId = `y4${detectedSemType}`;

          if (semId) {
            activeSemesterId = semId;
            detectedSemestersSet.add(activeSemesterId);
            if (!scannedCoursesBySemester[activeSemesterId]) {
              scannedCoursesBySemester[activeSemesterId] = [];
            }
          }
        }

        const courseMatch = cleanLine.match(/\b(\d{7})\b/);
        
        if (courseMatch) {
          const code = courseMatch[1];
          const afterCode = cleanLine.substring(courseMatch.index + code.length).trim();
          
          const tokens = afterCode.split(/\s+/);
          let grade = null;
          let gradeIndex = -1;
          
          for (let i = tokens.length - 1; i >= 0; i--) {
            // ลบเครื่องหมายแปลกๆ รอบๆ ทิ้ง แต่เก็บตัวอักษรและเครื่องหมาย + ไว้
            let cleanToken = tokens[i].replace(/^[^A-Z]+|[^A-Z\+\-]+$/gi, '').toUpperCase();
            
            // ช่วยซ่อมกรณี OCR อ่าน C+ เพี้ยน
            if (cleanToken === "C4" || cleanToken === "C T") cleanToken = "C+";
            if (cleanToken === "B4") cleanToken = "B+";
            if (cleanToken === "D4") cleanToken = "D+";
            if (cleanToken === "A+") cleanToken = "A"; 

            if (validGrades.includes(cleanToken)) {
              grade = cleanToken;
              gradeIndex = i;
              break; 
            }
          }

          if (grade) {
            let nameTokens = tokens.slice(0, gradeIndex);
            let credits = 3.0; 
            
            if (nameTokens.length > 0) {
              const lastToken = nameTokens[nameTokens.length - 1];
              if (/^\d([\.,][\dO])?$/i.test(lastToken)) {
                let credStr = lastToken.replace(/O/i, '0').replace(',', '.');
                credits = parseFloat(credStr) || 3.0;
                nameTokens.pop(); 
              }
            }

            let targetSemId = activeSemesterId;
            if (!targetSemId) {
              const inferredSem = defaultSemesters.find((s) => s.courses.some((c) => c.code === code));
              if (inferredSem) {
                targetSemId = inferredSem.id;
                detectedSemestersSet.add(targetSemId);
                if (!scannedCoursesBySemester[targetSemId]) {
                  scannedCoursesBySemester[targetSemId] = [];
                }
              }
            }

            if (targetSemId) {
              let finalName = nameTokens.join(" ").trim();
              
              defaultSemesters.forEach((s) => {
                const matchedDefault = s.courses.find((c) => c.code === code);
                if (matchedDefault && finalName.length < 4) finalName = matchedDefault.name;
              });

              scannedCoursesBySemester[targetSemId].push({
                code,
                name: finalName || "วิชาที่บันทึกผ่านรูปภาพ",
                credits,
                grade,
              });
            }
          }
        }
      });

      if (detectedSemestersSet.size > 0) {
        
        const scannedWs = [];
        for (const [semId, courses] of Object.entries(scannedCoursesBySemester)) {
          courses.forEach(c => {
            if (c.grade === "W") {
              scannedWs.push({ ...c, fromSemId: semId });
            }
          });
        }

        let updatedSemestersState = [];

        setSemesters((prevSemesters) => {
          const updatedSemesters = prevSemesters.map((sem) => {
            if (!detectedSemestersSet.has(sem.id)) {
              return sem;
            }

            const newScannedCourses = scannedCoursesBySemester[sem.id];
            if (!newScannedCourses || newScannedCourses.length === 0) {
              return sem;
            }

            // ⭐ ไฮไลท์การแก้ปัญหาเทอมหาย: ใช้การ Merge แทน Overwrite
            const scannedMap = {};
            newScannedCourses.forEach(c => scannedMap[c.code] = c);

            // 1. อัปเดตเกรดวิชาที่มีอยู่แล้วในเทอมนี้
            const mergedCourses = sem.courses.map(existingCourse => {
              if (scannedMap[existingCourse.code]) {
                const updatedGrade = scannedMap[existingCourse.code].grade;
                delete scannedMap[existingCourse.code]; // ติ๊กไว้ว่าทำแล้ว
                return { ...existingCourse, grade: updatedGrade };
              }
              return existingCourse; // วิชาไหนไม่มีในรูป ก็ปล่อยทิ้งไว้แบบเดิม ไม่ลบออก!
            });

            // 2. ถ้ามีวิชาที่อ่านเจอจากรูป แต่ไม่เคยมีในกระดาน ให้แอดเพิ่มเข้าไป
            Object.values(scannedMap).forEach((newC, idx) => {
              mergedCourses.push({
                id: `ocr_added_${sem.id}_${newC.code}_${Date.now()}_${idx}`,
                code: newC.code,
                name: newC.name,
                credits: newC.credits,
                grade: newC.grade,
              });
            });

            return {
              ...sem,
              isOpen: true,
              courses: mergedCourses,
            };
          });

          updatedSemestersState = updatedSemesters; 
          return updatedSemesters;
        });

        if (scannedWs.length > 0) {
          const wToPrompt = scannedWs.filter((wCourse) => {
            let foundElsewhere = false;
            for (const sem of updatedSemestersState) {
              if (sem.id !== wCourse.fromSemId) {
                if (sem.courses.some((c) => c.code === wCourse.code)) {
                  foundElsewhere = true; 
                  break;
                }
              }
            }
            return !foundElsewhere;
          });

          if (wToPrompt.length > 0) {
            setWCoursesToPlace(wToPrompt);
            const initPlacements = {};
            wToPrompt.forEach(c => (initPlacements[c.code] = ""));
            setWPlacements(initPlacements);
            setShowWModal(true); 
          }
        }

        triggerNotification(`นำเข้าข้อมูลสำเร็จ! อัปเดตข้อมูล ${detectedSemestersSet.size} ภาคเรียน`);
      } else {
        triggerNotification("ไม่พบรูปแบบเกรดหรือรหัสวิชาที่ตรง มึงอัพใหม่ชัดๆดิ๊");
      }
    } catch (error) {
      console.error("OCR Error:", error);
      triggerNotification("error จ้า ไม่รู้เป็น here ไร รีเว็บแล้วอัพใหม่ไป");
    } finally {
      setIsOcrProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleConfirmWPlacement = () => {
    setSemesters(prev => prev.map(sem => {
      const coursesToAdd = wCoursesToPlace.filter(c => wPlacements[c.code] === sem.id);
      
      if (coursesToAdd.length > 0) {
        const newCourses = coursesToAdd.map((c, idx) => ({
          id: `w_retake_${sem.id}_${c.code}_${Date.now()}_${idx}`,
          code: c.code,
          name: c.name,
          credits: c.credits,
          grade: "" 
        }));
        return { ...sem, courses: [...sem.courses, ...newCourses], isOpen: true };
      }
      return sem;
    }));
    
    setShowWModal(false);
    setWCoursesToPlace([]);
    triggerNotification("เพิ่มวิชาที่ติด W ลงในเทอมใหม่เรียบร้อย จัดการซ่อมซะ");
  };

  const statistics = useMemo(() => {
    let currentCAX = 0;
    let currentCGX = 0;
    let currentGPX = 0;

    const semesterSummary = semesters.map((sem) => {
      let semCA = 0;
      let semCG = 0;
      let semGP = 0;
      let semAttemptedTotal = 0;

      sem.courses.forEach((course) => {
        semAttemptedTotal += course.credits;

        if (course.grade && course.grade !== "W" && course.grade !== "U" && course.grade !== "F") {
          semCG += course.credits;
        }

        if (course.grade && course.grade !== "W") {
          const point = gradePoints[course.grade];
          if (point !== null && point !== undefined) {
            semCA += course.credits;
            semGP += course.credits * point;
          }
        }
      });

      currentCAX += semCA;
      currentCGX += semCG;
      currentGPX += semGP;

      const currentGPAX_at_sem = currentCAX > 0 ? currentGPX / currentCAX : 0;

      return {
        id: sem.id,
        title: sem.title,
        calculated: semCA,
        ca: semCA,
        cg: semCG,
        gp: semGP,
        gpa: semCA > 0 ? semGP / semCA : 0,
        gpaxAtSemester: currentGPAX_at_sem,
        caxAtSemester: currentCAX,
        cgxAtSemester: currentCGX,
        attemptedTotal: semAttemptedTotal,
      };
    });

    let remainingCalculatedCredits = 0;
    semesters.forEach((sem) => {
      sem.courses.forEach((course) => {
        if (!course.grade) {
          if (course.credits > 0) {
            remainingCalculatedCredits += course.credits;
          }
        }
      });
    });

    const finalGPAX = currentCAX > 0 ? currentGPX / currentCAX : 0;
    let targetGP = targetGPAX * (currentCAX + remainingCalculatedCredits);
    let requiredGPForRemaining = targetGP - currentGPX;
    let requiredGPAInFuture = remainingCalculatedCredits > 0 ? requiredGPForRemaining / remainingCalculatedCredits : 0;

    return {
      semesterSummary,
      currentCAX,
      currentCGX,
      currentGPX,
      finalGPAX,
      remainingCalculatedCredits,
      requiredGPAInFuture: Math.max(0, requiredGPAInFuture),
    };
  }, [semesters, targetGPAX]);

  const chartPoints = useMemo(() => {
    const data = statistics.semesterSummary.filter((s) => s.ca > 0);
    if (data.length === 0) return "";
    const width = 500;
    const height = 120;
    const padding = 20;

    const xStep = (width - padding * 2) / Math.max(1, data.length - 1);

    return data.map((d, index) => {
      const x = padding + index * xStep;
      const y = height - padding - (d.gpaxAtSemester / 4.0) * (height - padding * 2);
      return { x, y, label: d.gpaxAtSemester.toFixed(2), title: d.title };
    });
  }, [statistics]);

  return (
    <div className="min-h-screen bg-slate-50 p-3 md:p-6 font-sans text-slate-800">
      
      {/* ⚠️ MODAL ดักวิชาที่ติด W */}
      {showWModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 relative">
            
            <button onClick={() => setShowWModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>

            <div className="flex items-center space-x-2 text-rose-600">
              <AlertTriangle size={24} />
              <h2 className="text-xl font-bold">แจ้งเตือน: พบรายวิชาที่ติด W</h2>
            </div>
            
            <p className="text-sm text-slate-500">
              ระบบตรวจพบว่ามึงติด W ในวิชาต่อไปนี้ และยังไม่มีการลงซ่อมในเทอมอื่น ต้องการนำไปลงเรียนใหม่ในเทอมไหนมั้ย?
            </p>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
              {wCoursesToPlace.map(course => (
                <div key={course.code} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <div className="font-bold text-slate-700 flex justify-between items-start">
                    <span>{course.code} {course.name}</span>
                    <span className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded text-xs">เกรด W</span>
                  </div>
                  <select
                    value={wPlacements[course.code]}
                    onChange={e => setWPlacements({...wPlacements, [course.code]: e.target.value})}
                    className="mt-3 w-full p-2.5 border border-slate-200 rounded-xl text-sm focus:border-pink-500 focus:outline-none"
                  >
                    <option value="">ไม่ลงเรียนใหม่ (ลอยแพไว้)</option>
                    {semesters
                      .filter(s => s.id !== course.fromSemId) 
                      .map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <button 
              onClick={handleConfirmWPlacement} 
              className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-pink-200 mt-4"
            >
              ยืนยันการเพิ่มวิชา
            </button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Banner Alert Notification */}
        {showNotification && (
          <div className="fixed bottom-5 right-5 bg-slate-950 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 z-50 animate-bounce text-sm">
            {isOcrProcessing ? (
              <Loader2 size={18} className="text-pink-400 animate-spin" />
            ) : (
              <CheckCircle size={18} className="text-pink-400" />
            )}
            <span>{notificationMessage}</span>
          </div>
        )}

        {/* TOP BRANDING HEADER */}
        <div className="bg-gradient-to-r from-pink-600 via-pink-500 to-rose-500 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>CHEMTECH • CHULA</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              ระบบคำนวนคะแนนจะได้ไม่ต้องใช้ web ฟ้าๆกรอกทีละอัน
            </h1>
            <p className="text-pink-100 text-sm md:text-base max-w-xl">
              จำลองและวางแผนเกรดสะสม (GPAX) จะได้ตาสว่างว่าจะมีงานทำมั้ย
            </p>
          </div>
          <div className="flex flex-row flex-wrap md:flex-col justify-end gap-3 self-center md:self-auto w-full md:w-auto">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handleImageUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isOcrProcessing}
              className="flex flex-1 items-center justify-center space-x-2 bg-pink-100 text-pink-700 hover:bg-white hover:scale-105 active:scale-95 transition-all px-4 py-2.5 rounded-xl text-sm font-bold shadow-md w-full md:w-auto disabled:opacity-50"
            >
              {isOcrProcessing ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <UploadCloud size={16} />
              )}
              <span>
                {isOcrProcessing ? "กำลังอ่านเกรดรอแป๊ป..." : "อัปโหลดรูปเกรด"}
              </span>
            </button>

            <button
              onClick={handleReset}
              className="flex flex-1 items-center justify-center space-x-2 bg-white text-pink-600 hover:bg-pink-50 hover:scale-105 active:scale-95 transition-all px-4 py-2.5 rounded-xl text-sm font-bold shadow-md w-full md:w-auto"
            >
              <RefreshCw size={16} />
              <span>เริ่มใหม่ทั้งหมด</span>
            </button>
          </div>
        </div>

        {/* DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT DASHBOARD: CUMULATIVE STATS */}
          <div className="lg:col-span-5 space-y-6">
            {/* GPAX OVERVIEW */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/30 rounded-full blur-2xl -z-10"></div>
              <h2 className="text-sm font-bold uppercase text-slate-400 tracking-wider mb-4 flex items-center justify-between">
                <span>เกรดเฉลี่ยสะสมรวมคาดการณ์</span>
                <span className="bg-pink-100 text-pink-600 px-2 py-0.5 rounded text-[10px]">
                  GPAX
                </span>
              </h2>

              <div className="flex items-baseline space-x-3">
                <span className="text-6xl font-black text-slate-800 tracking-tight">
                  {statistics.finalGPAX > 0 ? statistics.finalGPAX.toFixed(2) : "0.00"}
                </span>
                <span className="text-sm font-semibold text-slate-400">/ 4.00</span>
              </div>

              <div className="mt-4 w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-500 to-rose-500 h-full transition-all duration-500"
                  style={{ width: `${(statistics.finalGPAX / 4) * 100}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-slate-100 text-center">
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">หน่วยกิตคิดเกรด (CAX)</p>
                  <p className="text-base font-bold text-slate-700">{statistics.currentCAX.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">หน่วยกิตผ่านจริง (CGX)</p>
                  <p className="text-base font-bold text-slate-700">{statistics.currentCGX.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">คะแนนสะสม (GPX)</p>
                  <p className="text-base font-bold text-slate-700">{statistics.currentGPX.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* GOAL ESTIMATOR / PLANNER */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
              <h3 className="font-bold text-slate-700 flex items-center space-x-2">
                <Target size={18} className="text-pink-500" />
                <span>ตั้งเป้าหมายในอนาคตดูว่าเกรดมึงไหวมั้ย</span>
              </h3>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-slate-500">เป้าหมาย GPAX ของคุณ:</span>
                  <span className="text-pink-600 font-bold text-sm">{targetGPAX.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="2.00"
                  max="4.00"
                  step="0.05"
                  value={targetGPAX}
                  onChange={(e) => setTargetGPAX(parseFloat(e.target.value))}
                  className="w-full accent-pink-600 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>2.00 (เกณฑ์จบ)</span>
                  <span>3.25 (เกียรตินิยม 2)</span>
                  <span>3.60 (เกียรตินิยม 1)</span>
                </div>
              </div>

              {statistics.remainingCalculatedCredits > 0 ? (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <p className="text-xs text-slate-500 font-medium">
                    คุณเหลือหน่วยกิตที่ต้องคำนวณอีกประมาณ{" "}
                    <strong className="text-slate-800 font-semibold">
                      {statistics.remainingCalculatedCredits.toFixed(1)} หน่วยกิต
                    </strong>
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-semibold">เกรดเฉลี่ยที่ต้องทำในอนาคต:</span>
                    <span
                      className={`text-lg font-black px-3 py-1 rounded-xl ${
                        statistics.requiredGPAInFuture > 4.0
                          ? "bg-red-100 text-red-600"
                          : statistics.requiredGPAInFuture > 3.0
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {statistics.requiredGPAInFuture > 4.0 ? "เป็นไปไม่ได้จ้าา" : statistics.requiredGPAInFuture.toFixed(2)}
                    </span>
                  </div>

                  {statistics.requiredGPAInFuture > 4.0 ? (
                    <div className="text-[11px] text-red-500 flex items-start space-x-1.5 pt-1">
                      <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                      <span>คะแนนมึงไม่ถึง ภาษาชาวบ้านเรียกว่าเป็นไปไม่ได้ ปรับลงด่วนเลยมึงอย่าเพ้อฝัน</span>
                    </div>
                  ) : statistics.requiredGPAInFuture > 3.25 ? (
                    <p className="text-[11px] text-amber-600">
                      ก็เป็นไปได้อยู่แต่ท้าทายหน่อย คุณต้องพยายามรักษามาตรฐานเกรด B+ ถึง A
                      เป็นส่วนใหญ่ในวิชาที่เหลือ ว่าง่ายๆคือเลิกนอนไถติ๊กต่อกแล้วมาตั้งใจเรียนอาจจะเป็นไปได้
                    </p>
                  ) : (
                    <p className="text-[11px] text-green-600">
                      เป้าหมายอยู่ในระดับที่เป็นไปได้สูง ค่อยๆ วางแผนเกรดรายเทอมให้ได้ตามเกณฑ์นี้ครับ
                    </p>
                  )}
                </div>
              ) : (
                <div className="p-3 bg-pink-50 rounded-xl border border-pink-100 text-xs text-pink-700 text-center">
                  กรอกคะแนนครบหมดทุกวิชาแล้ว! ผลเกรดสะสมจริงคือเกรดสะสมสุดท้ายของคุณ
                </div>
              )}
            </div>

            {/* GPAX TREND GRAPH (SVG) */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
              <h3 className="font-bold text-slate-700 flex items-center space-x-2">
                <TrendingUp size={18} className="text-pink-500" />
                <span>แนวโน้มผลเกรดเฉลี่ยสะสม (GPAX Trend)</span>
              </h3>

              {chartPoints.length > 0 ? (
                <div className="pt-2">
                  <div className="relative w-full h-[120px]">
                    <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                      <line x1="20" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="20" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="20" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1" />

                      {chartPoints.length > 1 && (
                        <path
                          d={`M ${chartPoints.map((p) => `${p.x} ${p.y}`).join(" L ")}`}
                          fill="none"
                          stroke="#ec4899"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}

                      {chartPoints.map((p, i) => (
                        <g key={i} className="group/dot">
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="5"
                            className="fill-pink-600 hover:fill-rose-500 hover:r-7 transition-all cursor-pointer"
                          />
                          <text
                            x={p.x}
                            y={p.y - 10}
                            textAnchor="middle"
                            className="text-[10px] font-bold fill-slate-600 bg-white"
                          >
                            {p.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 px-1 pt-2 overflow-x-auto whitespace-nowrap">
                    {statistics.semesterSummary
                      .filter((s) => s.ca > 0)
                      .map((d, index) => (
                        <span key={index} className="truncate max-w-[50px]" title={d.title}>
                          {d.title.split(" ")[0]} {d.title.split(" ").slice(-1)}
                        </span>
                      ))}
                  </div>
                </div>
              ) : (
                <div className="h-[120px] flex items-center justify-center text-slate-400 text-sm italic">
                  ไม่มีข้อมูลแสดงกราฟ (ลองเลือกเกรดในแต่ละวิชาด้านล่าง)
                </div>
              )}
            </div>
          </div>

          {/* RIGHT CONTENT: SEMESTERS LIST */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center px-2">
              <h2 className="text-lg font-extrabold text-slate-700 flex items-center space-x-2">
                <BookOpen size={20} className="text-pink-600" />
                <span>แผนการศึกษาทั้งหมด</span>
              </h2>
              <span className="text-xs font-semibold text-slate-400">
                คลิกที่ชื่อเพื่อเปิด/ปิด แผงวิชา
              </span>
            </div>

            <div className="space-y-3">
              {semesters.map((semester) => {
                const summary = statistics.semesterSummary.find((s) => s.id === semester.id);

                return (
                  <div
                    key={semester.id}
                    className={`bg-white rounded-2xl shadow-sm border ${
                      semester.isHistoric ? "border-slate-100 opacity-95" : "border-pink-100 ring-1 ring-pink-50"
                    } overflow-hidden transition-all`}
                  >
                    {/* ACCORDION HEADER */}
                    <div
                      onClick={() => toggleSemester(semester.id)}
                      className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center cursor-pointer hover:bg-slate-50 transition gap-3"
                    >
                      <div className="flex items-center space-x-3 w-full sm:w-auto">
                        <div className="shrink-0">
                          {semester.isOpen ? (
                            <ChevronUp size={18} className="text-slate-400" />
                          ) : (
                            <ChevronDown size={18} className="text-slate-400" />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={semester.title}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => handleUpdateSemesterTitle(semester.id, e.target.value)}
                              className="font-bold text-slate-700 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-pink-500 focus:outline-none focus:bg-white px-1 py-0.5 text-sm md:text-base w-60 md:w-80"
                            />
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium pl-1">
                            วิชาลงทะเบียนทั้งหมด {semester.courses.length} วิชา
                          </p>
                        </div>
                      </div>

                      {/* SEMESTER QUICK STATS */}
                      <div className="flex space-x-2 self-end sm:self-auto">
                        <div className="bg-slate-100/80 px-3 py-1 rounded-lg text-center min-w-[70px]">
                          <p className="text-[8px] text-slate-400 font-bold uppercase">หน่วยกิต (CA)</p>
                          <p className="text-xs font-bold text-slate-600">
                            {summary?.calculated !== undefined ? summary.calculated.toFixed(1) : "0.0"}
                          </p>
                        </div>
                        <div className="bg-pink-50 px-3 py-1 rounded-lg text-center min-w-[70px]">
                          <p className="text-[8px] text-pink-500 font-bold uppercase">GPA ประจำเทอม</p>
                          <p className="text-xs font-black text-pink-700">
                            {summary && summary.calculated > 0 ? summary.gpa.toFixed(2) : "-.--"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* ACCORDION CONTENT (TABLE OF COURSES) */}
                    {semester.isOpen && (
                      <div className="border-t border-slate-100">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-wider border-b border-slate-100">
                                <th className="px-4 py-2 font-bold w-24">รหัสวิชา</th>
                                <th className="px-4 py-2 font-bold">ชื่อวิชา</th>
                                <th className="px-4 py-2 font-bold text-center w-16">หน่วยกิต</th>
                                <th className="px-4 py-2 font-bold text-center w-24">ผลการเรียน</th>
                                <th className="px-2 py-2 text-center w-8"></th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs md:text-sm">
                              {semester.courses.map((course) => (
                                <tr key={course.id} className="hover:bg-slate-50/30 transition">
                                  {/* Course Code */}
                                  <td className="px-4 py-2 font-mono">
                                    <input
                                      type="text"
                                      value={course.code}
                                      placeholder="รหัสวิชา"
                                      onChange={(e) => handleUpdateCourse(semester.id, course.id, "code", e.target.value)}
                                      className="w-full bg-transparent border-b border-transparent focus:border-pink-300 focus:outline-none font-semibold text-slate-600"
                                    />
                                  </td>
                                  {/* Course Name */}
                                  <td className="px-4 py-2">
                                    <input
                                      type="text"
                                      value={course.name}
                                      placeholder="ชื่อวิชาภาษาอังกฤษ / ไทย"
                                      onChange={(e) => handleUpdateCourse(semester.id, course.id, "name", e.target.value)}
                                      className={`w-full bg-transparent border-b border-transparent focus:border-pink-300 focus:outline-none font-medium ${
                                        !course.code ? "text-blue-500 italic font-normal" : "text-slate-700"
                                      }`}
                                    />
                                  </td>
                                  {/* Course Credits */}
                                  <td className="px-4 py-2 text-center">
                                    <input
                                      type="number"
                                      step="0.5"
                                      min="0"
                                      value={course.credits}
                                      onChange={(e) => handleUpdateCourse(semester.id, course.id, "credits", parseFloat(e.target.value) || 0)}
                                      className="w-full text-center bg-transparent border-b border-transparent focus:border-pink-300 focus:outline-none font-bold text-slate-500"
                                    />
                                  </td>
                                  {/* Course Grade */}
                                  <td className="px-4 py-2">
                                    <div className="flex justify-center">
                                      <select
                                        value={course.grade}
                                        onChange={(e) => handleUpdateCourse(semester.id, course.id, "grade", e.target.value)}
                                        className={`appearance-none bg-white border ${
                                          course.grade
                                            ? course.grade === "W" || course.grade === "F" || course.grade === "U"
                                              ? "border-red-300 ring-2 ring-red-50 text-red-600 font-bold"
                                              : course.grade === "S" || course.grade === "A"
                                              ? "border-emerald-300 ring-2 ring-emerald-50 text-emerald-700 font-bold"
                                              : "border-pink-300 ring-2 ring-pink-50 text-pink-700 font-bold"
                                            : "border-slate-200 text-slate-400 hover:border-slate-300"
                                        } rounded-lg px-2 py-1 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition-all cursor-pointer text-center w-full max-w-[85px] text-xs`}
                                      >
                                        <option value="">- เลือก -</option>
                                        <option value="A">A</option>
                                        <option value="B+">B+</option>
                                        <option value="B">B</option>
                                        <option value="C+">C+</option>
                                        <option value="C">C</option>
                                        <option value="D+">D+</option>
                                        <option value="D">D</option>
                                        <option value="F">F</option>
                                        <optgroup label="เกรดไม่นับแต้ม">
                                          <option value="S">S (ผ่าน)</option>
                                          <option value="U">U (ไม่ผ่าน)</option>
                                          <option value="W">W (ถอน)</option>
                                        </optgroup>
                                      </select>
                                    </div>
                                  </td>
                                  {/* Delete Course Row */}
                                  <td className="px-2 py-2 text-center">
                                    <button
                                      onClick={() => handleRemoveCourse(semester.id, course.id)}
                                      className="text-slate-300 hover:text-red-500 transition-colors"
                                      title="ลบวิชานี้"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* TABLE FOOTER BUTTONS */}
                        <div className="p-3 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                          <button
                            onClick={() => handleAddCourse(semester.id)}
                            className="flex items-center space-x-1 text-xs font-semibold text-pink-600 hover:text-pink-700 bg-white hover:bg-pink-50 border border-pink-100 px-3 py-1.5 rounded-lg transition"
                          >
                            <Plus size={14} />
                            <span>เพิ่มรายวิชาในเทอมนี้</span>
                          </button>

                          <button
                            onClick={() => handleRemoveSemester(semester.id)}
                            className="text-xs font-semibold text-red-500 hover:text-red-700 flex items-center space-x-1 hover:underline"
                          >
                            <Trash2 size={13} />
                            <span>ลบภาคเรียนนี้ออก</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ADD NEW SEMESTER BUTTON */}
            <button
              onClick={handleAddSemester}
              className="w-full border-2 border-dashed border-slate-200 hover:border-pink-300 hover:bg-pink-50/50 text-slate-500 hover:text-pink-600 transition rounded-2xl p-4 flex items-center justify-center space-x-2 text-sm font-bold"
            >
              <Plus size={18} />
              <span>เพิ่มภาคเรียนหรือเทอมฝึกงานจำลอง</span>
            </button>
          </div>
        </div>

        {/* DETAILS INFO FOOTER CARD */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-700 flex items-center space-x-2 text-sm">
              <Info size={16} className="text-pink-500" />
              <span>เกณฑ์คิดเกรดวิชา S/U, W</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              วิชาที่ได้เกรด <strong>S (Satisfactory)</strong> หรือ <strong>W (Withdrawn)</strong> จะไม่ถูกนำมารวมในการคิดหน่วยกิตเฉลี่ย (CA) และจะไม่ถูกหารเป็น GPAX ทำให้ไม่มีการฉุดเกรดเฉลี่ยของภาคการศึกษาครับ
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-700 flex items-center space-x-2 text-sm">
              <GraduationCap size={16} className="text-pink-500" />
              <span>เกียรตินิยมของจุฬาฯ</span>
            </h4>
            <ul className="text-xs text-slate-500 space-y-1 list-disc list-inside">
              <li><strong>เกียรตินิยมอันดับ 1:</strong> GPAX ถึง 3.60 ขึ้นไป</li>
              <li><strong>เกียรตินิยมอันดับ 2:</strong> GPAX ถึง 3.25 ขึ้นไป</li>
              <li>* ต้องไม่เคยได้ F หรือ U ตลอดหลักสูตร และจบภายในเวลาที่กำหนด</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-700 flex items-center space-x-2 text-sm">
              <Save size={16} className="text-pink-500" />
              <span>ระบบจัดเก็บข้อมูลปลอดภัย</span>
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              ข้อมูลแผนการเรียนและการเลือกเกรดจำลองทั้งหมด จะถูกจัดเก็บบนเบราว์เซอร์ของมึงกุอ่านไม่ได้ ปลอดภัยแน่นอน
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;