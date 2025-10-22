"use client"
import Card from '@/components/card/Card';
//list all the projects created by the user on the platform 
import { Button } from '@/components/ui/button';
import { projectAPI } from '@/lib/api';
import { Loader } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'


//this page is in development and contains no good UI --> testing purposes
const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading,setLoading]=useState(false);

    const fetchProjects = async () => {
        setLoading(true);
        const data = await projectAPI.getAllProjects();
        setProjects(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchProjects();
    }, [])

    if(loading){
        return(
            <div className='h-[92dvh] w-full flex items-center justify-center'>
                <Loader className='animate-spin' />
            </div>
        )
    }


    return projects.length == 0 ? (
        <div className='flex flex-col gap-10 h-[92dvh] w-full items-center justify-center'>
            <h2>Have a cause ? Let's get started by creating our first project</h2>
            <Button><Link href={'/create-project'}>Create</Link></Button>
        </div>
    ) : (
        <div className='h-[92dvh] w-full'>
            <div className='flex items-center justify-center mb-10'>
                <Button><Link href={'/create-project'}>Create</Link></Button>
            </div>
            <div className='flex w-full'>
                {projects.map((project: any) => (
                    <div key={project.id} className='flex flex-wrap gap-10 px-6 py-4'>
                        <Card item={project} />
                        <Card item={project} />
                        <Card item={project} />
                        <Card item={project} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Projects
