import React from "react";
import { Text, TextInput, TouchableOpacity, View, ScrollView, Modal } from "react-native";
import tw from "twrnc";
import { useEvaluation } from "@/hooks/useEvaluation";
import { CriteriaKeys, ParametersKeys } from "../../types/evaluationTypes";
import { criteriaTexts } from "../../constants/criteriaText";
import { parameterTexts } from "../../constants/parameterText";
import { labels } from "../../constants/labels";
//import { evaluationStyles as styles } from "../../styles/evaluationStyles";

export default function EvaluationPage() {
    const {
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
        handleConfirmSave
    } = useEvaluation();

    return (
        <ScrollView style={tw`p-5`} keyboardShouldPersistTaps="handled">
            <Text style={tw`text-2xl font-semibold text-neutral-800 mb-5 text-center`}>
                Evaluación del Proyecto
            </Text>

            {/* Selector de Profesor */}
            <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Seleccionar profesor</Text>
            <View style={tw`border border-neutral-300 rounded-lg bg-white max-h-[150px] overflow-scroll`}>
                {teachers.map((item) => (
                    <TouchableOpacity
                        key={item.cedula}
                        style={tw`p-3 border border-neutral-200 rounded-lg mb-2 bg-neutral-50`}
                        onPress={() => setSelectedTeacher(item)}
                    >
                        <Text style={tw`text-base`}>
                            {item.names} {item.lastnames} - {item.grade} ({item.career ?? "Sin carrera"})
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {selectedTeacher && (
                <Text style={tw`mt-2.5 font-bold`}>
                    Profesor seleccionado: {selectedTeacher.names} {selectedTeacher.lastnames}
                </Text>
            )}

            {/* Buscador de Alumnos */}
            <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Buscar alumno</Text>
            <TextInput
                style={tw`border border-neutral-300 rounded-lg p-3 mb-4 bg-white`}
                placeholder="Escribe nombre o cédula"
                value={search}
                onChangeText={(text) => {
                    setSearch(text);
                    setShowDropdown(true);
                }}
            />

            {showDropdown && filteredStudents.length > 0 && (
                <View style={tw`border border-neutral-300 rounded-lg bg-white max-h-[150px]`}>
                    {filteredStudents.map((item) => (
                        <TouchableOpacity
                            key={item.cedula}
                            style={tw`p-3 border border-neutral-200 rounded-lg mb-2 bg-neutral-50`}
                            onPress={() => handleSelectStudent(item)}
                        >
                            <Text style={tw`text-base`}>
                                {item.names} - {item.grade} ({item.career})
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {showDropdown && search.length > 0 && filteredStudents.length === 0 && (
                <Text style={tw`text-red-500 mt-2.5`}>No se encontró ningún alumno</Text>
            )}

            {/* Tema del proyecto */}
            <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Tema del Proyecto</Text>
            <Text style={tw`text-base italic mb-5 text-neutral-700`}>
                Integración y Gestión de Vacantes de Empleo a través de un Sistema Frontend y Backend Escalable y Seguro
            </Text>

            {/* Criterios */}
            <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Criterios (sobre 4)</Text>
            {(Object.keys(criteriaTexts) as CriteriaKeys[]).map((key) => (
                <View key={key} style={tw`bg-white rounded-xl p-4 mb-5 border border-neutral-200 shadow-sm`}>
                    <Text style={tw`text-base mb-2.5 font-medium`}>{criteriaTexts[key]}</Text>
                    <View style={tw`flex-row justify-start mt-2.5`}>
                        {[4, 3, 2, 1].map((val) => {
                            const isSelected = form.criteria[key] === val;
                            let bgClass = "bg-neutral-200";

                            if (isSelected) {
                                bgClass = val >= 3 ? "bg-green-500" : val === 2 ? "bg-yellow-400" : "bg-red-500";
                            }

                            return (
                                <TouchableOpacity
                                    key={val}
                                    style={tw`${bgClass} p-3 rounded-md w-12 items-center mr-2`}
                                    onPress={() => updateCriteria(key, val)}
                                    >
                                    <Text style={tw`text-base font-semibold text-black`}>{val}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                    {form.criteria[key] > 0 && (
                        <Text style={tw`mt-2 text-sm italic text-neutral-800`}>{labels[form.criteria[key]]}</Text>
                    )}
                </View>
            ))}

            {/* Parámetros */}
            <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Parámetros del Proyecto Empresarial (sobre 10)</Text>
            {(Object.keys(parameterTexts) as ParametersKeys[]).map((key) => (
                <View key={key} style={tw`bg-white rounded-xl p-4 mb-5 border border-neutral-200 shadow-sm`}>
                    <Text style={tw`text-base mb-2.5 font-medium`}>{parameterTexts[key]}</Text>
                    <TextInput
                        style={tw`border border-neutral-300 rounded-lg p-3 mb-4 bg-white`}
                        placeholder="Nota"
                        keyboardType="numeric"
                        value={form.parameters[key] === 0 ? "" : form.parameters[key].toString()}
                        onChangeText={(text) => updateParameter(key, Number(text))}
                    />
                </View>
            ))}

            {/* Resultados */}
            <Text style={tw`text-base font-medium mt-2.5`}>Nota criterios (máx 3): {scores.criteriaScore}</Text>
            <Text style={tw`text-base font-medium mt-2.5`}>Nota parámetros (máx 7): {scores.paramScore}</Text>
            <Text style={tw`text-base font-medium mt-2.5`}>Nota final: {scores.finalScore}</Text>

            {/* Comentarios */}
            <View style={tw`bg-white rounded-xl p-4 mb-5 border border-neutral-200 shadow-sm`}>
                <Text style={tw`text-lg font-medium mt-7 mb-2 text-neutral-600`}>Comentarios / Observaciones</Text>
                <TextInput
                    style={tw`border border-neutral-300 rounded-lg p-3 min-h-[80px] bg-neutral-100`}
                    placeholder="Opcional"
                    placeholderTextColor="#999"
                    multiline
                    value={form.comments}
                    onChangeText={updateComments}
                />
            </View>

            {/* Botón Guardar */}
            <TouchableOpacity style={tw`bg-green-500 p-4 rounded-lg items-center mt-5`} onPress={handleSubmit}>
                <Text style={tw`text-base font-semibold text-black`}>Guardar</Text>
            </TouchableOpacity>

            {/* Modal de Confirmación */}
            <Modal visible={showConfirm} transparent animationType="slide">
                <View style={tw`flex-1 justify-center items-center bg-black/50`}>
                    <View style={tw`bg-white p-5 rounded-xl w-[90%]`}>
                        <Text style={tw`text-2xl font-semibold text-neutral-800 mb-5 text-center`}>Confirmar Evaluación</Text>
                        <Text><Text style={tw`font-bold`}>Profesor:</Text> {selectedTeacher ? `${selectedTeacher.names} ${selectedTeacher.lastnames}` : "No seleccionado"}</Text>
                        <Text><Text style={tw`font-bold`}>Alumno:</Text> {selectedStudent?.names}</Text>
                        <Text><Text style={tw`font-bold`}>Nota criterios:</Text> {scores.criteriaScore}</Text>
                        <Text><Text style={tw`font-bold`}>Nota parámetros:</Text> {scores.paramScore}</Text>
                        <Text><Text style={tw`font-bold`}>Nota final:</Text> {scores.finalScore}</Text>
                        <Text><Text style={tw`font-bold`}>Comentarios:</Text> {form.comments.trim() === "" ? "Ninguno" : form.comments}</Text>

                        <View style={tw`flex-row justify-between mt-5`}>
                            <TouchableOpacity
                                style={tw`p-3 rounded-md items-center flex-1 mr-2.5 bg-red-500`}
                                onPress={() => setShowConfirm(false)}
                            >
                                <Text style={tw`text-base font-semibold text-black`}>Cancelar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={tw`p-3 rounded-md items-center flex-1 bg-green-500`}
                                onPress={handleConfirmSave}
                            >
                                <Text style={tw`text-base font-semibold text-black`}>Guardar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}