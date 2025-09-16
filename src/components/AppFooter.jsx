const AppFooter = ({children}) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 flex flex-col items-center justify-center text-center text-sm text-gray-500 dark:text-gray-400 mt-auto">
      {children || null}
      <div>Made with ❤️ by <a href="https://github.com/chouhan-abhi/Streaks"><u>Dracket</u></a></div>
    </footer>
  );
};

export default AppFooter;