import { useEffect, useState } from "react";

function ResizePage() {
    const [rezied, setRezied] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setRezied(true);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className="w-full flex justify-center flex-col items-center">
            <h1 className="font-bold">Resize checked :</h1>

            <p
                className={`text-red-500 transition-all duration-700 ease-in-out
          ${rezied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
        `}
            >
                !سایز صفحه تغییر کرد
            </p>
        </div>
    );
}

export default ResizePage;
