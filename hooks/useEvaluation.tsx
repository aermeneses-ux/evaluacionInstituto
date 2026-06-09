import { useState, useEffect } from "react";
import { getEvaluations, createEvaluation } from "../services/evaluation.services";

export const useEvaluation = () => {
    const [evaluations, setEvaluations] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        getEvaluations()
            .then(setEvaluations)
            .finally(() => setLoading(false));
    }, []);

    const addEvaluation = async (evaluation: any) => {
        const newEval = await createEvaluation(evaluation);
        setEvaluations([...evaluations, newEval]);
    };

    return { evaluations, loading, addEvaluation };
};
