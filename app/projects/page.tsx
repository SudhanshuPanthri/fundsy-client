"use client"
//list all the projects created by the user on the platform 
import { Button } from '@/components/ui/button';
import { projectAPI } from '@/lib/api';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'


//this page is in development and contains no good UI --> testing purposes
const Projects = () => {
    const [projects, setProjects] = useState([]);

    const fetchProjects = async () => {
        const data = await projectAPI.getAllProjects();
        setProjects(data);
    }

    useEffect(() => {
        fetchProjects();
    }, [])


    return projects.length == 0 ? (
        <div className='flex flex-col gap-10 h-[92dvh] w-full items-center justify-center'>
            <h2>Have a cause ? Let's get started by creating our first project</h2>
            <Button><Link href={'/create-project'}>Create</Link></Button>
        </div>
    ) : (
        <div className='flex flex-col gap-10 h-[92dvh] w-full items-center justify-center'>
            <div>
                {projects.map((project: any) => (
                    <div key={project.id}>
                        {project.title}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Projects
