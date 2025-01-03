'use client'

import React from "react";

// interface HighlightTextComponentProps {
//     content: string
// }

const HighlightComponent = ({ text }: { text: string }) => {
    return <span className="text-highlight-full">{text}</span>;
};

const HighlightTextComponent = (props: any) => {

    const { content } = props

    const contents = content?.split(/\*\[(.*?)\]/g).map((part: any, index: any) => {
        if (index % 2 === 1) {
            return <HighlightComponent key={index} text={part} />;
        }
        return <span key={index}>{part}</span>;
    });

    return contents
};

export default HighlightTextComponent