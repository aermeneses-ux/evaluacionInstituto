import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from "react-native";

// Tipos
type CriteriaKeys = "presentation" | "quality" | "mastery" | "clarity" | "satisfaction";
type ParametersKeys =
    | "proactivity"
    | "delivery"
    | "compliance"
    | "depth"
    | "objectives"
    | "methodology"
    | "contribution";

type Student = {
    cedula: string;
    name: string;
    grade: string;
    career: string;
};

// Datos temporales de alumnos
const students: Student[] = [
    { cedula: "0102030405", name: "Juan Pérez", grade: "3er semestre", career: "Desarrollo de Software" },
    { cedula: "0203040506", name: "María López", grade: "4to semestre", career: "Desarrollo de Software" },
    { cedula: "0304050607", name: "Carlos Sánchez", grade: "5to semestre", career: "Desarrollo de Software" },
];

// Textos de criterios
const criteriaTexts: Record<CriteriaKeys, string> = {
    presentation: "Presentación en tiempo y forma (formato, normas APA, cronograma)",
    quality: "Calidad de la presentación (uso de ayudas técnicas y audiovisuales)",
    mastery: "Dominio del contenido",
    clarity: "Claridad y precisión en la exposición",
    satisfaction: "Satisfacción de la Empresa Formadora",
};

// Textos de parámetros
const parameterTexts: Record<ParametersKeys, string> = {
    proactivity: "Proactividad, independencia y compromiso demostrado en la elaboración del proyecto",
    delivery: "Plazo y calidad en la entrega de documentos",
    compliance: "Cumplimiento de parámetros en el proyecto empresarial escrito",
    depth: "Desarrollo del proyecto en profundidad y aporte a la solución del problema",
    objectives: "Cumplimiento de requerimientos / objetivos planteados al inicio del proyecto",
    methodology: "Uso de metodología científica y aplicación de normas bibliográficas",
    contribution: "Aporte al proyecto acorde al nivel académico",
};

// Etiquetas
const labels: Record<number, string> = {
    4: "Excelente",
    3: "Bueno",
    2: "Regular",
    1: "Deficiente",
};

export default function EvaluationPage() {
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const [form, setForm] = useState({
        professorName: "",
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

    const calculateScores = () => {
        const criteriaValues = Object.values(form.criteria);
        const criteriaAvg = criteriaValues.reduce((a, b) => a + b, 0) / criteriaValues.length;
        const criteriaScore = (criteriaAvg / 4) * 3;

        const paramValues = Object.values(form.parameters);
        const paramAvg = paramValues.reduce((a, b) => a + b, 0) / paramValues.length;
        const paramScore = (paramAvg / 10) * 7;

        return {
            criteriaScore: criteriaScore.toFixed(2),
            paramScore: paramScore.toFixed(2),
            finalScore: (criteriaScore + paramScore).toFixed(2),
        };
    };

    const scores = calculateScores();

    const handleSubmit = () => {
        if (!selectedStudent) {
            alert("Selecciona un alumno primero");
            return;
        }
        const commentsToShow = form.comments.trim() === "" ? "Ninguna" : form.comments;
        alert(
            `Evaluación guardada:\nProfesor: ${form.professorName}\nAlumno: ${selectedStudent.name}\nNota criterios: ${scores.criteriaScore}\nNota parámetros: ${scores.paramScore}\nNota final: ${scores.finalScore}\nComentarios: ${commentsToShow}`
        );
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Evaluación del Proyecto</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre del profesor"
                value={form.professorName}
                onChangeText={(text) => setForm({ ...form, professorName: text })}
            />

            <Text style={styles.subtitle}>Selecciona un alumno</Text>
            {students.map((student) => (
                <TouchableOpacity
                    key={student.cedula}
                    style={[
                        styles.studentButton,
                        selectedStudent?.cedula === student.cedula && styles.studentSelected,
                    ]}
                    onPress={() => setSelectedStudent(student)}
                >
                    <Text style={styles.studentText}>
                        {student.name} - {student.grade} ({student.career})
                    </Text>
                </TouchableOpacity>
            ))}

            <Text style={styles.subtitle}>Tema del Proyecto</Text>
            <Text style={styles.topic}>
                Integración y Gestión de Vacantes de Empleo a través de un Sistema Frontend y Backend Escalable y Seguro
            </Text>

            <Text style={styles.subtitle}>Criterios (sobre 4)</Text>
            {Object.keys(criteriaTexts).map((key) => {
                const typedKey = key as CriteriaKeys;
                return (
                    <View key={typedKey} style={styles.card}>
                        <Text style={styles.criteriaText}>{criteriaTexts[typedKey]}</Text>
                        <View style={styles.buttonRowLeft}>
                            {[4, 3, 2, 1].map((val) => (
                                <TouchableOpacity
                                    key={val}
                                    style={[
                                        styles.button,
                                        form.criteria[typedKey] === val && (
                                            val >= 3 ? styles.buttonGreen : val === 2 ? styles.buttonYellow : styles.buttonRed
                                        ),
                                    ]}
                                    onPress={() => setForm({ ...form, criteria: { ...form.criteria, [typedKey]: val } })}
                                >
                                    <Text style={styles.buttonText}>{val}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {form.criteria[typedKey] > 0 && (
                            <Text style={styles.label}>{labels[form.criteria[typedKey]]}</Text>
                        )}
                    </View>
                );
            })}

            <Text style={styles.subtitle}>Parámetros del Proyecto Empresarial (sobre 10)</Text>
            {(Object.keys(parameterTexts) as ParametersKeys[]).map((key) => (
                <View key={key} style={styles.card}>
                    <Text style={styles.criteriaText}>{parameterTexts[key]}</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nota"
                        keyboardType="numeric"
                        value={form.parameters[key].toString()}
                        onChangeText={(text) =>
                            setForm({ ...form, parameters: { ...form.parameters, [key]: Number(text) } })
                        }
                    />
                </View>
            ))}

            <Text style={styles.result}>Nota criterios (máx 3): {scores.criteriaScore}</Text>
            <Text style={styles.result}>Nota parámetros (máx 7): {scores.paramScore}</Text>
            <Text style={styles.result}>Nota final: {scores.finalScore}</Text>

            <View style={styles.card}>
                <Text style={styles.subtitle}>Comentarios / Observaciones</Text>
                <TextInput
                    style={styles.commentBox}
                    placeholder="Opcional"
                    placeholderTextColor="#999"
                    multiline
                    value={form.comments}
                    onChangeText={(text) => setForm({ ...form, comments: text })}
                />
            </View>

            <TouchableOpacity style={styles.buttonSave} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Guardar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },

    // Títulos y subtítulos
    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 18,
        fontWeight: "500",
        marginTop: 30,
        marginBottom: 10,
        color: "#555",
    },
    topic: {
        fontSize: 16,
        fontStyle: "italic",
        marginBottom: 20,
        color: "#444",
    },

    // Inputs generales
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        backgroundColor: "#fff",
    },

    // Card estilo para criterios, parámetros y comentarios
    card: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 15,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#ddd",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },

    // Botones de criterios
    buttonRowLeft: {
        flexDirection: "row",
        justifyContent: "flex-start",
        marginTop: 10,
    },
    button: {
        backgroundColor: "#eee",
        padding: 12,
        borderRadius: 6,
        width: 50,
        alignItems: "center",
        marginRight: 8,
    },
    buttonGreen: { backgroundColor: "#4CAF50" }, // verde
    buttonYellow: { backgroundColor: "#FFD700" }, // amarillo
    buttonRed: { backgroundColor: "#FF4C4C" }, // rojo
    buttonText: { fontSize: 16, fontWeight: "600", color: "#000" },

    // Etiquetas debajo de botones
    label: { marginTop: 8, fontSize: 14, fontStyle: "italic", color: "#333" },

    // Resultados finales
    result: { fontSize: 16, fontWeight: "500", marginTop: 10 },

    // Botón guardar
    buttonSave: {
        backgroundColor: "#4CAF50",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 20,
    },

    // Estilos de alumnos
    studentButton: {
        padding: 12,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginBottom: 10,
        backgroundColor: "#f9f9f9",
    },
    studentSelected: { backgroundColor: "#d0f0c0", borderColor: "#4CAF50" },
    studentText: { fontSize: 16 },

    // Bloques de criterios y parámetros
    criteriaBlock: { marginBottom: 25 },
    criteriaText: { fontSize: 16, marginBottom: 10, fontWeight: "500" },

    // Caja de comentarios
    commentBox: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        minHeight: 80,
        backgroundColor: "#f5f5f5",
        textAlignVertical: "top", // asegura que el texto empiece arriba
    },
});
