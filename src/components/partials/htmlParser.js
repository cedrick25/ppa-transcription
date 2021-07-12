
import parse from 'html-react-parser';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import React from 'react';

const styles = StyleSheet.create({
    page: {
        flexDirection: 'row',
    },
    leftColumn: {
        width: '100px',
        flexGrow: 0,
    },
    rightColumn: {
        // margin: '10px 0',
        flexGrow: 1,
    },
    date: {
        color: '#6B7280',
        fontSize: '9px',
        marginTop: '1px',
    },
    container: {
        width: '100%',
        display: 'flex',
    },
    section: {
        width: '100%',
        paddingVertical: '20px',
        paddingHorizontal: '40px',
        display: 'flex',
    },
    header: {
        width: '100%',
        paddingVertical: '10px',
        display: 'flex',
        textAlign: 'center',
        margin: 'auto',
    },
    h1: {
        color: '#000',
        fontSize: '11px',
        fontWeight: '900',
        textTransform: 'uppercase',
        marginVertical: '3px',
    },
    p: {
        color: '#333',
        fontSize: '10px',
        fontWeight: 'normal',
        marginVertical: '2px',
    },

});

const convertNode = element => {
    let value;

    console.log('Element:')
    console.log(element)

    const content = element['$$typeof'] === 'Symbol(react.element)'
        ? convert(element.props.children)
        : element.props.children;

    switch (element.type) {
        case 'strong':
            value = <Text style={styles.h1}>{content}</Text>;
            break;
        default:
            value = <Text>{content}</Text>;
            break;
    }

    return value;
}

const convert = html => {

    const returnContentConst =
        Array.isArray(html)
            ? html.map(element => convertNode(element))
            : convertNode(html)

    return returnContentConst;
}

// check if element is array
// if array: foreach then convert to element then pass children to self
// if not array convert to element then pass children to self

// element/s > children (element/s)

const htmlParser = (htmlString) => {
    if (htmlString) {
        const parsedHtml = parse(htmlString);

        console.log('Parsed:');
        console.log(parsedHtml);

        return convert(parsedHtml);
    }
}

export default htmlParser;
