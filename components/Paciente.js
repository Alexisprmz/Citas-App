import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const Paciente = ({
    item,
    setModalVisible,//para la edicion del paciente
    setPaciente,// para la edicion del paciente 
    setModalPaciente,
}) => {
    return (
        <Pressable>
            <View style={styles.contenedor1}>
                <Text style={styles.label}>Paciente: </Text>
                <Text style={styles.texto}>{item.paciente}</Text>
                <Text style={styles.fecha}>{item.fecha}</Text>

                <View style={styles.contenedorBotones}>
                    <Pressable
                        style={[styles.btn, styles.btnEditar]}
                        onPress={() => {
                            setModalVisible(true)
                            setPaciente(item)
                        }}
                    >
                        <Text style={styles.btonTexto}>Editar</Text>
                    </Pressable>

                    <Pressable
                        style={[styles.btn, styles.btnEliminar]}
                        onPress={() => {
                            setModalPaciente(true)
                            setPaciente(item)
                        }}
                    >
                        <Text style={styles.btonTexto}>Eliminar</Text>
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    contenedor1: {
        backgroundColor: '#FFF',
        padding: 20,
        borderBottomColor: '#94a3b8',
        borderBottomWidth: 1,
    },
    label: {
        color: '#374151',
        textTransform: 'uppercase',
        fontWeight: '700',
        marginBottom: 10,
    },
    texto: {
        color: '#6D28D9',
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 10,
    },
    fecha: {
        color: '#374151',
    },
    contenedorBotones: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },

    btn: {
        width: '45%',
        paddingVertical: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    btnEditar: {
        backgroundColor: '#F59E0B',
    },
    btnEliminar: {
        backgroundColor: '#EF4444',
    },
    btonTexto: {
        textTransform: 'uppercase',
        fontWeight: '700',
        fontSize: 12,
        color: '#FFF',
    }
});

export default Paciente