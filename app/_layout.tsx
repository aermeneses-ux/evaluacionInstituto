import { Stack } from "expo-router";


export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Pagina principal" }} />
            <Stack.Screen name="qualification" options={{ title: "Evaluacion docente" }} />
        </Stack>
    );
}