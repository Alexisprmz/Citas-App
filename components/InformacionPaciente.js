import { View, Text, Modal, SafeAreaView, Pressable, StyleSheet } from 'react-native';
import React from 'react';

const InformacionPaciente = ({ paciente, setPaciente, modalPaciente, setModalPaciente }) => {

  const handleCerrar = () => {
    setPaciente({});
    setModalPaciente(false);
  };

  return (
    <Modal animationType="slide" visible={modalPaciente}>
      <SafeAreaView style={styles.contenedor}>

        <Text style={styles.titulo}>
          Informacion <Text style={styles.tituloBold}>Paciente</Text>
        </Text>

        <Pressable style={styles.btnCerrar} onPress={handleCerrar}>
          <Text style={styles.btnCerrarTexto}>X Cerrar</Text>
        </Pressable>

        <View style={styles.tarjeta}>
          <View style={styles.campo}>
            <Text style={styles.etiqueta}>NOMBRE:</Text>
            <Text style={styles.valor}>{paciente.paciente}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.etiqueta}>PROPIETARIO:</Text>
            <Text style={styles.valor}>{paciente.propietario}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.etiqueta}>EMAIL:</Text>
            <Text style={styles.valor}>{paciente.email}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.etiqueta}>TELÉFONO:</Text>
            <Text style={styles.valor}>{paciente.telefono}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.etiqueta}>FECHA ALTA:</Text>
            <Text style={styles.valor}>{paciente.fecha}</Text>
          </View>

          <View style={styles.campo}>
            <Text style={styles.etiqueta}>SÍNTOMAS:</Text>
            <Text style={styles.valor}>{paciente.sintomas}</Text>
          </View>
        </View>

      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#F59E0B',
    flex: 1,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 30,
    color: '#FFF',
  },
  tituloBold: {
    fontWeight: '900',
  },
  btnCerrar: {
    marginVertical: 30,
    backgroundColor: '#DC5C00', 
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCerrarTexto: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  tarjeta: {
    backgroundColor: '#FFF',
    marginHorizontal: 30,
    borderRadius: 10,
    padding: 20,
    gap: 10,
  },
  campo: {
    marginBottom: 6,
  },
  etiqueta: {
    color: '#374151',
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  valor: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default InformacionPaciente;