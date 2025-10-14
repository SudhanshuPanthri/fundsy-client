//list all the projects created by the user on the platform 
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react'

const Projects = () => {

    const projects = [];

    return projects.length == 0 ? (
        <div>
            <h2>Have a cause ? Let's get started by creating our first project</h2>
            <Button><Link href={'/create-project'}>Create</Link></Button>
        </div>
    ) : (
        <div>
            Projects
        </div>
    )
}

export default Projects
