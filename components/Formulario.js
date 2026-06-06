import {
  View,
  Text,
  Modal,
  SafeAreaView,
  Pressable,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';

let DateTimePicker;
if (Platform.OS !== 'web') {
  DateTimePicker = require('@react-native-community/datetimepicker').default;
}

const Formulario = ({ modalVisible, cerrarModal, pacientes, setPacientes }) => {
  const [paciente, setPaciente]     = useState('');
  const [propietario, setPropietario] = useState('');
  const [email, setEmail]           = useState('');
  const [telefono, setTelefono]     = useState('');
  const [sintomas, setSintomas]     = useState('');

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showPicker, setShowPicker]     = useState(false);

  const formatearFecha = (date) =>
    date
      ? date.toLocaleDateString('es-MX', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        })
      : '';

  const limpiarFormulario = () => {
    setPaciente('');
    setPropietario('');
    setEmail('');
    setTelefono('');
    setSelectedDate(new Date());
    setSintomas('');
    setShowPicker(false);
  };
  const handleCancelar = () => {
    limpiarFormulario();
    cerrarModal();
  };
  const onChangeDateNative = (event, date) => {
    setShowPicker(Platform.OS === 'ios'); 
    if (date) setSelectedDate(date);
  };
  const onChangeDateWeb = (e) => {
    const value = e.target.value; 
    if (value) {
      const [year, month, day] = value.split('-');
      setSelectedDate(new Date(year, month - 1, day));
    }
  };

  const toInputDateValue = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const handleCita = () => {
    if ([paciente, propietario, email, telefono, sintomas].includes('')) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    const nuevoPaciente = {
      id: Date.now().toString(),
      paciente,
      propietario,
      email,
      telefono,
      fecha: formatearFecha(selectedDate),
      sintomas,
    };
    setPacientes([...pacientes, nuevoPaciente]);

    limpiarFormulario();
    cerrarModal();
  };

  return (
    <Modal animationType="slide" visible={modalVisible}>
      <SafeAreaView style={styles.formulario}>
        <ScrollView>
          {}
          <Text style={styles.titulo}>
            Nueva <Text style={styles.tituloBold}>Cita</Text>
          </Text>

          {}
          <Pressable style={styles.btnCancelar} onPress={handleCancelar}>
            <Text style={styles.btnCancelarTexto}>✕ Cancelar</Text>
          </Pressable>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Paciente</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre del paciente"
              placeholderTextColor="#9ca3af"
              value={paciente}
              onChangeText={setPaciente}
            />
          </View>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Nombre del Propietario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre del propietario"
              placeholderTextColor="#9ca3af"
              value={propietario}
              onChangeText={setPropietario}
            />
          </View>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Email de Contacto</Text>
            <TextInput
              style={styles.input}
              placeholder="email@ejemplo.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Teléfono de Contacto</Text>
            <TextInput
              style={styles.input}
              placeholder="Tu teléfono"
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </View>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Fecha de la Cita</Text>

            {Platform.OS === 'web' ? (
              <input
                type="date"
                value={toInputDateValue(selectedDate)}
                onChange={onChangeDateWeb}
                style={webDateInputStyle}
              />
            ) : (
              <>
                <Pressable
                  style={styles.inputPicker}
                  onPress={() => setShowPicker(true)}
                >
                  <Text style={styles.inputText}>
                    {formatearFecha(selectedDate)}
                  </Text>
                  <Text style={styles.iconoCalendario}>📅</Text>
                </Pressable>

                {showPicker && DateTimePicker && (
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={onChangeDateNative}
                    locale="es-MX"
                  />
                )}
              </>
            )}
          </View>

          {}
          <View style={styles.campo}>
            <Text style={styles.label}>Síntomas</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe los síntomas"
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={4}
              value={sintomas}
              onChangeText={setSintomas}
            />
          </View>

          <Pressable style={styles.btnNuevaCita} onPress={handleCita}>
            <Text style={styles.btnNuevaCitaTexto}>Guardar Cita</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const webDateInputStyle = {
  backgroundColor: '#FFF',
  padding: '15px',
  borderRadius: '10px',
  border: 'none',
  fontSize: '16px',
  width: '100%',
  boxSizing: 'border-box',
  cursor: 'pointer',
  color: '#111827',
};

const styles = StyleSheet.create({
  formulario: {
    backgroundColor: '#6D28D9',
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
  campo: {
    marginTop: 10,
    marginHorizontal: 30,
  },
  label: {
    color: '#FFF',
    marginBottom: 10,
    marginTop: 15,
    fontSize: 20,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  btnCancelar: {
    marginVertical: 30,
    backgroundColor: '#5827A4',
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
  },
  btnCancelarTexto: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  btnNuevaCita: {
    marginVertical: 50,
    backgroundColor: '#F59E0B',
    paddingVertical: 15,
    marginHorizontal: 30,
    borderRadius: 10,
  },
  btnNuevaCitaTexto: {
    color: '#5827A4',
    textAlign: 'center',
    fontWeight: '900',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  inputPicker: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 16,
    color: '#111827',
  },
  iconoCalendario: {
    fontSize: 18,
  },
});

export default Formulario;