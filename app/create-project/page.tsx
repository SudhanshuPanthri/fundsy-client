"use client";

import Uploader from '@/components/uploader/uploader';
import { lookupAPI } from '@/lib/api';
import { Upload } from 'lucide-react';
import React, { useEffect, useState } from 'react'

type Category = {
    id: number,
    category_name: string
}

const CreateProject = () => {
    const [categories, setCategories] = useState<Category[]>([]);

    const fetchCategories = async () => {
        const response = await lookupAPI.getCategories();
        setCategories(response);
        console.log(response);
        console.log(categories);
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
                    <form onSubmit={() => { console.log("hello") }} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Title</label>
                            <input
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Description</label>
                            <input
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Category</label>
                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base">
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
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
                            />
                        </div>
                        <div className='text-[#000] flex items-center justify-center gap-2'>
                            <span>Make sure to upload a picture for your cause</span>
                            {/* <Upload className='cursor-pointer'> */}
                            <Uploader />
                            {/* </Upload> */}
                        </div>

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
