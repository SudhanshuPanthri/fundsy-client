"use client";

import Uploader from '@/components/uploader/uploader';
import { authAPI, lookupAPI, Project, projectAPI } from '@/lib/api';
import { Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { FormEvent, useEffect, useState } from 'react'

type Category = {
    id: number,
    category_name: string
}

const CreateProject = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [data, setData] = useState<Project>({
        title: "",
        description: "",
        goal: 0,
        catergory_id: 0,
        projectImage: "",
        userEmail: ""
    });

    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        try {
            const response = await projectAPI.createProject(data);
            setData({
                title: "",
                description: "",
                goal: 0,
                catergory_id: 0,
                projectImage: "",
                userEmail: ""
            })
            router.push('/projects');
            console.log(response);
        }
        catch (e: any) {
            console.log(e.message);
        }
    }

    const fetchCategories = async () => {
        const response = await lookupAPI.getCategories();
        setCategories(response);
    }

    useEffect(() => {
        fetchCategories();
    }, [])

    return (

        // Create Project
        //         {/* things i need from user */}
        //         {/* title */}
        //         {/* description */}
        //         {/* category which will be coming from lookup table */}
        //         {/* payment id will come from razorpay later  */}
        //         {/* goal amount  */}
        //         {/* start date  */}
        //         {/* end date  */}
        //         {/* status will derived after publishing the project  */}
        //         {/* image uploader  */}
        <div className="flex h-[92dvh]">
            <div className="h-full w-[50%] flex items-center justify-center flex-col gap-6 px-16">
                <div className="w-full max-w-md">
                    <h1 className="text-2xl font-bold mb-8 uppercase tracking-wide text-center">
                        Create Project Of Your Dreams
                    </h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Title</label>
                            <input
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                                value={data.title}
                                onChange={(e) => {
                                    setData({ ...data, title: e.target.value })
                                }}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Description</label>
                            <input
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                                value={data.description}
                                onChange={(e) => {
                                    setData({ ...data, description: e.target.value })
                                }}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Category</label>
                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base" >
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id} onChange={(e) => { setData({ ...data, catergory_id: category.id }) }}>
                                        {category.category_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Goal Amount</label>
                            <input
                                type="number"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                                value={data.goal}
                                onChange={(e) => {
                                    setData({ ...data, goal: e.target.valueAsNumber })
                                }}
                            />
                        </div>
                        <div className='text-[#000] flex items-center justify-center gap-2'>
                            <span>Make sure to upload a picture for your cause</span>
                            <Uploader onUploadComplete={(url: string, email: string) => {
                                setData((prevData) => ({
                                    ...prevData,
                                    projectImage: url,
                                    userEmail: email
                                }));
                            }} />
                        </div>

                        {/* need to disable button till file is not uploaded  */}
                        <button
                            type="submit"
                            // disabled={loading}
                            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 text-base font-medium"
                        >
                            Create
                        </button>
                    </form>
                </div>
            </div>
            <div className="h-full w-[60%] flex items-center justify-center">
                <img src="/Project.gif" alt="Login GIF" className="w-[600px]" />
            </div>
        </div>
    );
}

export default CreateProject
