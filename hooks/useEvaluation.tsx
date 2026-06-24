import { useState, useEffect, useMemo } from "react";
import { create } from "axios"; 
import { Student, CriteriaKeys, ParametersKeys } from "../types/evaluationTypes";

// Configuración de la API conectada a tu servidor local de Laravel
// Nota: Si pruebas en un celular real con Expo, cambia 127.0.0.1 por la IP de tu PC (ej: 192.168.1.15)
const api = create({ baseURL: "http://127.0.0.1:8000/api" });

export const useEvaluation = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [teachers, setTeachers] = useState<Student[]>([]);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [selectedTeacher, setSelectedTeacher] = useState<Student | null>(null);
    const [search, setSearch] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [form, setForm] = useState({
        criteria: {
            presentation: 0,
            quality: 0,
            mastery: 0,
            clarity: 0,
            satisfaction: 0,
        } as Record<CriteriaKeys, number>,
        parameters: {
            proactivity: 0,
            delivery: 0,
            compliance: 0,
            depth: 0,
            objectives: 0,
            methodology: 0,
            contribution: 0,
        } as Record<ParametersKeys, number>,
        comments: "",
    });

    // Carga de datos inicial desde Laravel utilizando un solo llamado paralelo
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resStudents, resTeachers] = await Promise.all([
                    api.get<Student[]>("/users?role=student"),
                    api.get<Student[]>("/users?role=teacher")
                ]);
                setStudents(resStudents.data);
                setTeachers(resTeachers.data);
            } catch (err) {
                console.error("Error cargando usuarios desde Laravel:", err);
            }
        };
        fetchData();
    }, []); // 👈 Coma corregida correctamente aquí

    // Filtrado optimizado de estudiantes mediante useMemo (evita recálculos innecesarios)
    const filteredStudents = useMemo(() => {
        if (!search) return [];
        return students.filter((s) => {
            const nombre = s.names ?? "";
            const cedula = s.cedula ?? "";
            return (
                nombre.toLowerCase().includes(search.toLowerCase()) ||
                cedula.toLowerCase().includes(search.toLowerCase())
            );
        });
    }, [search, students]);

    const handleSelectStudent = (student: Student) => {
        setSelectedStudent(student);
        setSearch(student.names);
        setShowDropdown(false);
    };

    // Cálculos de notas optimizados mediante useMemo
    const scores = useMemo(() => {
        const criteriaValues = Object.values(form.criteria);
        const criteriaAvg = criteriaValues.reduce((a, b) => a + b, 0) / (criteriaValues.length || 1);
        const criteriaScore = (criteriaAvg / 4) * 3;

        const paramValues = Object.values(form.parameters);
        const paramAvg = paramValues.reduce((a, b) => a + b, 0) / (paramValues.length || 1);
        const paramScore = (paramAvg / 10) * 7;

        return {
            criteriaScore: criteriaScore.toFixed(2),
            paramScore: paramScore.toFixed(2),
            finalScore: (criteriaScore + paramScore).toFixed(2),
        };
    }, [form.criteria, form.parameters]);

    // Funciones helper para actualizar secciones específicas del formulario
    const updateCriteria = (key: CriteriaKeys, value: number) => {
        setForm((prev) => ({ ...prev, criteria: { ...prev.criteria, [key]: value } }));
    };

    const updateParameter = (key: ParametersKeys, value: number) => {
        setForm((prev) => ({ ...prev, parameters: { ...prev.parameters, [key]: value } }));
    };

    const updateComments = (text: string) => {
        setForm((prev) => ({ ...prev, comments: text }));
    };

    const handleSubmit = () => {
        if (!selectedStudent) {
            alert("Selecciona un alumno primero");
            return;
        }
        setShowConfirm(true);
    };

    // Envío del payload estructurado al endpoint de Laravel
    const handleConfirmSave = async () => {
        setShowConfirm(false);

        const payload = {
            internshipId: 1, // Cambiar dinámicamente según la lógica de tu negocio
            company_score: Number(scores.paramScore),
            institution_score: Number(scores.criteriaScore),
            final_score: Number(scores.finalScore),
            details: [
                ...Object.entries(form.criteria).map(([key, val]) => ({
                    type: "criterio",
                    name: key,
                    sub_type: "Defensa",
                    score: val,
                })),
                ...Object.entries(form.parameters).map(([key, val]) => ({
                    type: "parametro",
                    name: key,
                    sub_type: "Proyecto",
                    score: val,
                })),
            ],
        };

        try {
            await api.post("/evaluations", payload);
            alert("✅ Evaluación guardada en PostgreSQL mediante Laravel");
        } catch (err) {
            console.error("Error al guardar evaluación:", err);
            alert("❌ Error al guardar evaluación");
        }
    };

    return {
        teachers,
        selectedTeacher,
        setSelectedTeacher,
        search,
        setSearch,
        showDropdown,
        setShowDropdown,
        filteredStudents,
        selectedStudent,
        handleSelectStudent,
        form,
        updateCriteria,
        updateParameter,
        updateComments,
        scores,
        showConfirm,
        setShowConfirm,
        handleSubmit,
        handleConfirmSave,
    };
};