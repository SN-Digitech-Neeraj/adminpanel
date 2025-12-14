// components/Footer.tsx
export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white w-full flex items-center justify-center py-3 m-auto">
            <p className="text-center">&copy; {new Date().getFullYear()} My Admin Panel</p>
        </footer>
    );
}
