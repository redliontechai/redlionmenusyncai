import React, { useEffect } from 'react';

const PrivacyPolicy: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto space-y-8 text-gray-300">
                <div className="border-b border-white/10 pb-8">
                    <h1 className="text-4xl font-bold text-white mb-4">PRIVACY NOTICE</h1>
                    <p className="text-sm text-gray-500">Last update: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="space-y-6">
                    <p>
                        RED LION TECH SOLUTIONS, LLC, commercially known as RED LION AI, located at First St. East Point, GA 30344, is responsible for the use and protection of your personal data when navigating https://redlionai.com.
                    </p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white text-red-600">PRIMARY PURPOSES</h2>
                        <p>
                            The personal data we collect from you will be used for the following purposes that are necessary for the service you request:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-400">
                            <li>Response to contact form messages</li>
                            <li>Provision of any requested service</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white text-red-600">COLLECTED PERSONAL DATA</h2>
                        <p>
                            For the purposes indicated in this privacy notice, we may collect your identification and contact data.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white text-red-600">ARCO RIGHTS</h2>
                        <p>
                            You have the right to know what personal data we have about you, what we use it for, and the conditions of the use we give it (Access). Likewise, it is your right to request the correction of your personal information in case it is outdated, inaccurate, or incomplete (Rectification); that we delete it from our records or databases when you consider that it is not being used properly (Cancellation); as well as to oppose the use of your personal data for specific purposes (Opposition). These rights are known as ARCO rights.
                        </p>
                        <p>
                            To exercise any of the ARCO rights, you must submit the respective request via <a href="mailto:info@redlionai.com" className="text-red-500 hover:text-white transition-colors">info@redlionai.com</a>. The response to your request will be addressed within a maximum period of 15 business days.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white text-red-600">DATA COLLECTED BY THE WEBSITE</h2>
                        <p>
                            Our website automatically collects the following data:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-400">
                            <li>Technical connection data (IP address, browser type)</li>
                            <li>Standard usage analytics</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-white text-red-600">CONTACT</h2>
                        <p>
                            For more information about this privacy notice, you can contact us at:
                        </p>
                        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <p className="mb-2"><span className="font-bold text-white">Email:</span> <a href="mailto:info@redlionai.com" className="text-red-400 hover:text-white transition-colors">info@redlionai.com</a></p>
                            <p><span className="font-bold text-white">Website:</span> <a href="https://redlionai.com" className="text-red-400 hover:text-white transition-colors">redlionai.com</a></p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
