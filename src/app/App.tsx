import '@ant-design/v5-patch-for-react-19';
import UsersView from "../pages/users/users-view.tsx";
import { ConfigProvider, theme } from 'antd';
import { ThemeProvider, useTheme } from "./providers/theme.tsx";

function AppContent() {
    const { darkMode } = useTheme();

    return (
        <div className={darkMode ? 'dark' : ''}>
            <ConfigProvider
                theme={{
                    algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
                }}
            >
                <div className="bg-white text-black dark:bg-[#242424] dark:text-white min-h-screen">
                    <UsersView />
                </div>
            </ConfigProvider>
        </div>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}