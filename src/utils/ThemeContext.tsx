import { createContext, useContext, useState, useEffect, FC, ReactNode } from 'react';

interface ThemeContextType {
  currentTheme: string;
  changeCurrentTheme: (theme: string) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  currentTheme: 'light',
  changeCurrentTheme: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeProvider: FC<ThemeProviderProps> = ({children}) => {  
  const persistedTheme = localStorage.getItem('theme');
  const [theme, setTheme] = useState(persistedTheme || 'light');

  const changeCurrentTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.add('**:transition-none!');
    if (theme === 'light') {
      htmlElement.classList.remove('dark');
      htmlElement.style.colorScheme = 'light';
    } else {
      htmlElement.classList.add('dark');
      htmlElement.style.colorScheme = 'dark';
    }

    const transitionTimeout = setTimeout(() => {
      htmlElement.classList.remove('**:transition-none!');
    }, 1);
    
    return () => clearTimeout(transitionTimeout);
  }, [theme]);

  return <ThemeContext.Provider value={{ currentTheme: theme, changeCurrentTheme }}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;

export const useThemeProvider = () => useContext(ThemeContext);
