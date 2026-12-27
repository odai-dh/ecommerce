import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy - Sellby Store',
    description: 'Learn how Sellby Store collects, uses, and protects your personal information. Your privacy is important to us.',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="wrap py-10 sm:py-14">
            <div className="max-w-[68ch]">
                <h1 className="display text-5xl sm:text-7xl mb-8">Privacy Policy</h1>
                <p className="text-lg leading-relaxed">
                    At <span className="font-bold">Sellby Store</span>, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your information.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Information We Collect</h2>
                <p className="leading-relaxed">
                    We collect personal information that you provide to us, such as your name, email address, and payment details, when you make a purchase or sign up for an account.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">How We Use Your Information</h2>
                <p className="leading-relaxed">
                    We use your information to process transactions, provide customer support, and improve our services. We may also use your email address to send promotional offers, which you can opt out of at any time.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Sharing Your Information</h2>
                <p className="leading-relaxed">
                    We do not sell or rent your personal information to third parties. However, we may share your information with trusted partners to process payments or deliver products.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Data Security</h2>
                <p className="leading-relaxed">
                    We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Your Rights</h2>
                <p className="leading-relaxed">
                    You have the right to access, update, or delete your personal information. Please contact us at{' '}
                    <a href="mailto:support@sellby.com" className="underline underline-offset-4">
                        support@sellby.com
                    </a>{' '}
                    for assistance.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Changes to This Policy</h2>
                <p className="leading-relaxed">
                    We may update this Privacy Policy from time to time. Please review this page periodically for changes.
                </p>
                <p className="mt-10 leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at{' '}
                    <a href="mailto:support@sellby.com" className="underline underline-offset-4">
                        support@sellby.com
                    </a>.
                </p>
            </div>
        </div>
    );
}