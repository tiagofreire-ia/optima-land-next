import { ReactNode } from 'react';

export interface BaseItem {
    id?: string;
    title: string;
    desc: string;
}

export interface Service extends BaseItem {
    icon: string | ReactNode;
}

export interface Agent extends BaseItem {
    icon: string | ReactNode;
}

export interface Automation extends BaseItem {
    icon: string | ReactNode;
    features: string[];
}

export interface Testimonial {
    name: string;
    role: string;
    quote: string;
    image: string;
    companyIcon: string | ReactNode;
}

export interface FAQItem {
    question: string;
    answer: string;
}
