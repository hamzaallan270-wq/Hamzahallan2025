import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

// دالة لتوليد سؤال رياضي عشوائي
const generateQuestion = () => {
  // أرقام بين 100 و 1000
  let num1 = Math.floor(Math.random() * 901) + 100;
  let num2 = Math.floor(Math.random() * 901) + 100;
  
  // اختيار العملية (0 للجمع، 1 للطرح)
  const operation = Math.random() > 0.5 ? '+' : '-';
  
  // لضمان نتيجة غير سالبة في الطرح
  if (operation === '-' && num1 < num2) {
    [num1, num2] = [num2, num1]; // تبديل الأرقام
  }

  const questionText = `${num1} ${operation} ${num2}`;
  let correctAnswer;
  
  if (operation === '+') {
    correctAnswer = num1 + num2;
  } else {
    correctAnswer = num1 - num2;
  }

  return { questionText, correctAnswer };
};

export default function MathQuiz() {
  const [questionData, setQuestionData] = useState(generateQuestion());
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(1);
  const totalQuestions = 5; // يمكنك تعديل عدد الأسئلة هنا

  // وظيفة التحقق من إجابة الطالب
  const checkAnswer = () => {
    const userAnswer = parseInt(userInput);
    
    // التحقق من أن المدخل رقم صالح
    if (isNaN(userAnswer)) {
      Alert.alert('خطأ', 'الرجاء إدخال رقم صالح.');
      return;
    }
    
    // مقارنة الإجابة المدخلة بالإجابة الصحيحة
    if (userAnswer === questionData.correctAnswer) {
      setScore(score + 1);
      Alert.alert('أحسنت!', 'إجابة صحيحة. استمر!');
    } else {
      Alert.alert(
        'للأسف!',
        `إجابة خاطئة. الإجابة الصحيحة كانت: ${questionData.correctAnswer}`
      );
    }
    
    // الانتقال للسؤال التالي
    if (questionCount < totalQuestions) {
      setQuestionCount(questionCount + 1);
      setQuestionData(generateQuestion());
      setUserInput(''); // مسح الإدخال
    } else {
      // إنهاء الاختبار
      Alert.alert(
        '🎉 انتهى الاختبار! 🎉',
        `نتيجتك النهائية هي: ${score + (userAnswer === questionData.correctAnswer ? 1 : 0)} من أصل ${totalQuestions}`
      );
      // يمكنك هنا إعادة تعيين الاختبار للبدء من جديد
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>اختبار الرياضيات للصف السادس</Text>
      <Text style={styles.counter}>
        السؤال {questionCount} من {totalQuestions}
      </Text>
      
      <View style={styles.card}>
        <Text style={styles.question}>ما هو ناتج العملية؟</Text>
        <Text style={styles.operation}>{questionData.questionText} = ?</Text>
      </View>
      
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="أدخل إجابتك هنا"
        onChangeText={setUserInput}
        value={userInput}
        onSubmitEditing={checkAnswer} // يسمح بالضغط على Enter للتحقق
      />
      
      <Button title="تحقق من الإجابة" onPress={checkAnswer} color="#4CAF50" />

      <Text style={styles.scoreText}>النتيجة الحالية: {score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  counter: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 10,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  question: {
    fontSize: 18,
    marginBottom: 10,
    color: '#555',
  },
  operation: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007bff',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    width: '80%',
    backgroundColor: '#fff',
    textAlign: 'center',
    fontSize: 18,
  },
  scoreText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});
