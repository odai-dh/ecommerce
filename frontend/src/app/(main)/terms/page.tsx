import { Metadata } from 'next';


export const metadata: Metadata = {
    title: 'Terms of Service - Sellby Store',
    description: 'Read the terms and conditions for using Sellby Store. Learn about your rights and responsibilities as a user.',
};

export default function TermsPage() {
    return (
        <div className="wrap py-10 sm:py-14">
            <div className="max-w-[68ch]">
                <h1 className="display text-5xl sm:text-7xl mb-8">Terms of Service</h1>
                <p className="text-lg leading-relaxed">
                    Welcome to <span className="font-bold">Sellby Store</span>! By using our website, you agree to the following terms and conditions.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">General Terms</h2>
                <p className="leading-relaxed">
                    Sellby is a demo shop. The products are examples, checkout uses a Stripe test card, and orders are not shipped.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Privacy Policy</h2>
                <p className="leading-relaxed">
                    We value your privacy. Please review our{' '}
                    <a href="/terms/privacy" className="underline underline-offset-4">
                        Privacy Policy
                    </a>{' '}
                    for more details.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Payment and Refunds</h2>
                <p className="leading-relaxed">
                    All payments are processed securely. Refunds are subject to our refund policy.
                </p>
                <h2 className="text-xl font-bold mt-10 mb-3">Changes to Terms</h2>
                <p className="leading-relaxed">
                    We reserve the right to update these terms at any time. Please check this page periodically for updates.
                </p>
                <p className="mt-10 leading-relaxed">
                    If you have any questions about these terms, please contact us at{' '}
                    <a href="mailto:support@sellby.com" className="underline underline-offset-4">
                        support@sellby.com
                    </a>.
                </p>
            </div>
        </div>
    );
}