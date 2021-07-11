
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

    console.log(element)

    switch (element.type) {
        case 'strong':
            value = (<Text style={styles.h1}>{element.props.children}</Text>)
            break;
        default:
            value = (<Text>{element.props.children}</Text>)
            break;
    }

    return value;
}

const convert = elements => {
    // let returnContentConst;

    const returnContentConst = elements.map(element => {
        return (
            <Text>
                {
                    Array.isArray(element.props.children)
                        ? convert(element.props.children)
                        : convertNode(element)
                }
            </Text>
        );
    })

    return returnContentConst;
}

const htmlParser = (taskDescription) => {
    if (taskDescription) {
        const parsedHtml = parse(taskDescription);
        console.log(parsedHtml)

        return convert(parsedHtml);
    }
}

export default htmlParser;
