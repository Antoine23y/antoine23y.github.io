import {locations} from "#constants";
import clsx from "clsx";
import {useGSAP} from "@gsap/react";
import {Draggable} from "gsap/Draggable";
import useWindowStore from "#store/window.js";
import useLocationStore from "#store/location.js";

const projects = locations.work?.children ?? [];

const Home = () => {

    const { setActiveLocation } = useLocationStore();
    const { openWindow } = useWindowStore();

    const handleOpenProjectFinder = (project) => {
        setActiveLocation(project);
        openWindow("finder");
    }

    useGSAP(() => {
        Draggable.create('.folder')
    }, [])

    return <section id="home">
        <ul>
            {projects.map((project) => (
            <li key={project.id}
                className={clsx("group folder", project.windowPosition)}

                onClick={() => handleOpenProjectFinder(project)}
            >
                <img
                    src="images/folder.png"
                    alt={project.name}
                    className="w-[100px] h-[100px] object-contain"
                />
                <p className="text-sm font-medium text-white [text-shadow:0_2px_4px_black]">
                    {project.name}
                </p>
            </li>
            ))}
        </ul>
    </section>
}
export default Home
