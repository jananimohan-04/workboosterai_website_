import React from "react";

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen pt-24">
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-gradient-blue via-gradient-pink to-gradient-slate bg-clip-text text-transparent">
                    Privacy Policy
                </h1>

                <div className="space-y-8 text-muted-foreground">
                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">Privacy Policy for WorkBoosterAI</h2>
                        <p className="mb-4">Last Updated: 09 December 2025</p>
                        <p>
                            Welcome to WorkBoosterAI.com. Your privacy is important to us, and this Privacy Policy explains how we collect, use, store, protect, and manage your personal information when you use our website or services.
                        </p>
                        <p className="mt-2">
                            By accessing our platform, you agree to the practices described in this Privacy Policy.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">1. Information We Collect</h3>
                        <p className="mb-2">We collect information in the following categories:</p>

                        <div className="ml-4 space-y-4">
                            <div>
                                <h4 className="font-semibold text-foreground mb-2">a) Personal Information</h4>
                                <p className="mb-2">You may provide this information voluntarily when you:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>Create an account</li>
                                    <li>Contact us</li>
                                    <li>Subscribe to updates</li>
                                    <li>Use our services</li>
                                </ul>
                                <p className="mt-2 mb-2">This may include:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>Name</li>
                                    <li>Email address</li>
                                    <li>Phone number</li>
                                    <li>Business details</li>
                                    <li>Any information you enter into forms</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">b) Usage & Technical Data</h4>
                                <p className="mb-2">Automatically collected when you visit the website:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>IP address</li>
                                    <li>Browser type</li>
                                    <li>Device details</li>
                                    <li>Pages viewed</li>
                                    <li>Time spent on the site</li>
                                    <li>Cookies and tracking data</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">c) Service-Generated or Uploaded Data</h4>
                                <p className="mb-2">If you use AI tools or automation features, you may upload:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>Text inputs</li>
                                    <li>Documents</li>
                                    <li>Business-related data</li>
                                    <li>Workflow details</li>
                                </ul>
                                <p className="mt-2">We only use this data to provide and improve our services.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">2. How We Use Your Information</h3>
                        <p className="mb-2">We use your information for the following purposes:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>To provide and maintain our services</li>
                            <li>To improve website performance and user experience</li>
                            <li>To customize AI-based suggestions and results</li>
                            <li>To communicate updates, promotions, and important notices</li>
                            <li>To provide customer support</li>
                            <li>To prevent fraud or abuse of the platform</li>
                            <li>To analyze website traffic and trends</li>
                            <li>To comply with legal obligations</li>
                        </ul>
                        <p className="mt-2 font-semibold">We do not sell or trade your personal information.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">3. Cookies & Tracking Technologies</h3>
                        <p className="mb-2">We use cookies to:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>Improve website functionality</li>
                            <li>Remember user preferences</li>
                            <li>Analyze usage patterns</li>
                            <li>Enhance security</li>
                        </ul>
                        <p className="mt-2">You can control cookie settings through your browser. Disabling cookies may affect certain features of the website.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">4. Sharing of Information</h3>
                        <p className="mb-2">We may share your information only when necessary:</p>

                        <div className="ml-4 space-y-4">
                            <div>
                                <h4 className="font-semibold text-foreground mb-2">a) With Trusted Third-Party Service Providers</h4>
                                <p className="mb-2">For:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>Hosting</li>
                                    <li>Analytics</li>
                                    <li>Payment processing</li>
                                    <li>Email delivery</li>
                                    <li>AI/automation integrations</li>
                                </ul>
                                <p className="mt-2">These providers follow strict confidentiality agreements.</p>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">b) For Legal Reasons</h4>
                                <p className="mb-2">We may disclose information when required by:</p>
                                <ul className="list-disc pl-6 space-y-1">
                                    <li>Law</li>
                                    <li>Court orders</li>
                                    <li>Government authorities</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold text-foreground mb-2">c) Business Transfers</h4>
                                <p>If WorkBoosterAI undergoes a merger, acquisition, or asset transfer, your data may be part of the transaction — but always protected under this Privacy Policy.</p>
                            </div>
                        </div>

                        <p className="mt-4 font-semibold">We never sell your personal data to marketers.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">5. Data Security</h3>
                        <p className="mb-2">We use advanced security practices to protect your information, including:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>Encrypted connections (SSL/HTTPS)</li>
                            <li>Secure servers</li>
                            <li>Access-control protocols</li>
                            <li>Regular monitoring for security risks</li>
                        </ul>
                        <p className="mt-2">However, no system is 100% secure. We cannot guarantee complete protection against cyber threats, but we take every reasonable step to safeguard your information.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">6. Your Rights</h3>
                        <p className="mb-2">You have the right to:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>Access your personal data</li>
                            <li>Request correction of inaccurate data</li>
                            <li>Request deletion of your data (where legally allowed)</li>
                            <li>Withdraw consent for communication</li>
                            <li>Opt out of marketing emails anytime</li>
                        </ul>
                        <p className="mt-2">To exercise these rights, contact us at the email below.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">7. Data Retention</h3>
                        <p className="mb-2">We keep your information only as long as needed to:</p>
                        <ul className="list-disc pl-6 space-y-1">
                            <li>Provide services</li>
                            <li>Meet legal obligations</li>
                            <li>Resolve disputes</li>
                            <li>Improve user experience</li>
                        </ul>
                        <p className="mt-2">Once no longer needed, data is securely deleted.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">8. Links to Third-Party Websites</h3>
                        <p className="mb-2">Our website may contain links to external websites. We are not responsible for the privacy practices, content, or policies of those websites.</p>
                        <p>We encourage you to read their privacy policies separately.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">9. Children's Privacy</h3>
                        <p className="mb-2">Our services are not intended for individuals under the age of 18.</p>
                        <p>We do not knowingly collect information from minors.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">10. Changes to This Privacy Policy</h3>
                        <p className="mb-2">We may update this Privacy Policy from time to time. Revised versions will be posted with a new "Last Updated" date.</p>
                        <p>Continuing to use the website confirms your acceptance of the updated policy.</p>
                    </section>

                    <section>
                        <h3 className="text-lg font-semibold mb-2 text-foreground">11. Contact Information</h3>
                        <p className="mb-2">If you have any questions or requests regarding this Privacy Policy, please contact us:</p>
                        <p className="mb-1">📧 sales@workboosterai.com</p>
                        <p>🌐 https://workboosterai.com</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
