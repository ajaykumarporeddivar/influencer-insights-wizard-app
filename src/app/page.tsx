import { useState } from 'react';
import { Link } from 'next/link';
import { ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { merge } from 'tailwind-merge';

const HeroSection = () => {
  return (
    <section className="h-screen bg-gray-100">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h1 className="text-5xl font-bold mb-4">
          Find and Partner with the Right Influencers for Your Campaigns
        </h1>
        <p className="text-lg mb-8">
          Get access to a comprehensive platform for influencer discovery, partnership management, and campaign tracking.
        </p>
        <div className="flex space-x-4">
          <Link
            href="/dashboard"
            className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
          >
            Get Started Free →
          </Link>
          <Link
            href="/dashboard"
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
          >
            See Demo →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-lg font-bold mb-2">Influencer Discovery</h2>
            <p className="text-gray-600">
              Find influencers based on niche, audience demographics, engagement rates, and other relevant criteria.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-lg font-bold mb-2">Influencer Profiles</h2>
            <p className="text-gray-600">
              Get detailed profiles of influencers, including their audience demographics, content themes, engagement rates, and contact information.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-lg font-bold mb-2">Campaign Management</h2>
            <p className="text-gray-600">
              Manage your influencer campaigns, including campaign briefs, influencer assignments, and content tracking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow-md">
            <ArrowRight size={24} className="text-gray-600 mb-2" />
            <h3 className="text-lg font-bold mb-2">Influencer Discovery</h3>
            <p className="text-gray-600">
              Find influencers based on niche, audience demographics, engagement rates, and other relevant criteria.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <ArrowRight size={24} className="text-gray-600 mb-2" />
            <h3 className="text-lg font-bold mb-2">Influencer Profiles</h3>
            <p className="text-gray-600">
              Get detailed profiles of influencers, including their audience demographics, content themes, engagement rates, and contact information.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <ArrowRight size={24} className="text-gray-600 mb-2" />
            <h3 className="text-lg font-bold mb-2">Campaign Management</h3>
            <p className="text-gray-600">
              Manage your influencer campaigns, including campaign briefs, influencer assignments, and content tracking.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <ArrowRight size={24} className="text-gray-600 mb-2" />
            <h3 className="text-lg font-bold mb-2">Partnership Management</h3>
            <p className="text-gray-600">
              Manage your partnerships with influencers, including contract management, content collaboration, and payment tracking.
            </p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <ArrowRight size={24} className="text-gray-600 mb-2" />
            <h3 className="text-lg font-bold mb-2">Analytics and Reporting</h3>
            <p className="text-gray-600">
              Get insights into your campaign performance, including reach, engagement, and conversion rates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">How it Works</h2>
        <ol className="list-decimal">
          <li className="mb-4">
            <h3 className="text-lg font-bold mb-2">Sign up for an account</h3>
            <p className="text-gray-600">
              Create an account and get access to our platform.
            </p>
          </li>
          <li className="mb-4">
            <h3 className="text-lg font-bold mb-2">Find influencers</h3>
            <p className="text-gray-600">
              Use our search engine to find influencers based on niche, audience demographics, engagement rates, and other relevant criteria.
            </p>
          </li>
          <li className="mb-4">
            <h3 className="text-lg font-bold mb-2">Manage campaigns</h3>
            <p className="text-gray-600">
              Manage your influencer campaigns, including campaign briefs, influencer assignments, and content tracking.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="bg-white py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">10,000+</h3>
            <p className="text-gray-600">Users</p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">99.9%</h3>
            <p className="text-gray-600">Uptime</p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">1,000+</h3>
            <p className="text-gray-600">Influencers</p>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">5,000+</h3>
            <p className="text-gray-600">Campaigns</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section className="bg-gray-100 py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h2 className="text-3xl font-bold mb-4">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">Free</h3>
            <p className="text-gray-600">
              Get started with our free plan, including limited features.
            </p>
            <ul className="list-disc">
              <li>Influencer discovery</li>
              <li>Influencer profiles</li>
            </ul>
            <Link
              href="/dashboard"
              className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
            >
              Start Free
            </Link>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">Pro ($49/mo)</h3>
            <p className="text-gray-600">
              Get access to our pro features, including campaign management and partnership management.
            </p>
            <ul className="list-disc">
              <li>Influencer discovery</li>
              <li>Influencer profiles</li>
              <li>Campaign management</li>
              <li>Partnership management</li>
            </ul>
            <Link
              href="/dashboard"
              className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
            >
              Get Pro
            </Link>
          </div>
          <div className="bg-white p-4 rounded shadow-md">
            <h3 className="text-lg font-bold mb-2">Enterprise (Custom)</h3>
            <p className="text-gray-600">
              Get a custom plan tailored to your business needs.
            </p>
            <ul className="list-disc">
              <li>Influencer discovery</li>
              <li>Influencer profiles</li>
              <li>Campaign management</li>
              <li>Partnership management</li>
              <li>Custom features</li>
            </ul>
            <Link
              href="/dashboard"
              className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
            >
              Get Enterprise
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const CtaSection = () => {
  return (
    <section className="bg-orange-500 py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Launch Your Influencer Marketing Campaigns Today
        </h2>
        <Link
          href="/dashboard"
          className="bg-white hover:bg-gray-200 text-orange-500 font-bold py-2 px-4 rounded"
        >
          Launch Your Dashboard →
        </Link>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <div className="flex justify-between">
          <div>
            <h3 className="text-lg font-bold mb-2">Nexus OS</h3>
            <p className="text-gray-600">Built with love</p>
          </div>
          <div>
            <ul className="list-disc">
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-800">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-800">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-600 hover:text-gray-800">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

const DemoModeBanner = () => {
  return (
    <div className="bg-orange-500 text-white p-2 text-center">
      <p>Demo Mode</p>
    </div>
  );
};

export const metadata = {
  title: 'Influencer Insights Wizard',
  description: 'Find and partner with the right influencers for your campaigns',
};

export default function Page() {
  return (
    <>
      <DemoModeBanner />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <PricingSection />
      <CtaSection />
      <Footer />
    </>
  );
}