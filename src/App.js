import { Container, Content, Row, Column } from "./styles";
import Input from './components/Input';
import Button from './components/Button';
import { useState } from "react";

const App = () => {

    const [currentNumber, setCurrentNumber] = useState('0');
    const [firstNumber, setFirstNumber] = useState('0');
    const [operation, setOperation] = useState('');

    const handleAddNumber = (number) => {
        setCurrentNumber(prev => `${prev === '0' ? '': prev}${number}`)
    }

    const handleOnClear = () => {
      setCurrentNumber('0');
      setFirstNumber('0');
      setOperation('');
    }

    const handleOnClearLast = () => {
      setCurrentNumber('0');
    }

    const handleBackspace = () => {
      if (currentNumber.length > 1) {
        setCurrentNumber(currentNumber.slice(0, -1));
      } else {
        setCurrentNumber('0');
      }
    };

    
    const handleSum= () => {
        if(firstNumber === '0'){
          setFirstNumber(String(currentNumber));
          setCurrentNumber('0');
          setOperation('+')
        }else{
          const sum = Number(firstNumber) + Number(currentNumber);
          setCurrentNumber(String(sum));
          setOperation('');  
        }
    }

    const handleSubtraction = () => {
        if(firstNumber === '0'){
          setFirstNumber(String(currentNumber));
          setCurrentNumber('0');
          setOperation('-')
        }else{
          const subtraction = Number(firstNumber) - Number(currentNumber);
          setCurrentNumber(String(subtraction));
          setOperation('');  
        }
    }

    const handleMultiplication = () => {
        if(firstNumber === '0'){
          setFirstNumber(String(currentNumber));
          setCurrentNumber('0');
          setOperation('x')
        }else{
          const multiplication = Number(firstNumber) * Number(currentNumber);
          setCurrentNumber(String(multiplication));
          setOperation('');  
        }
    }

    const handleDivision = () => {
        if(firstNumber === '0'){
          setFirstNumber(String(currentNumber));
          setCurrentNumber('0');
          setOperation('/')
        }else{
          const division = Number(firstNumber) / Number(currentNumber);
          setCurrentNumber(String(division));
          setOperation('');  
        }
    }
    const handlePercentage = () => {

        if (firstNumber === '0' || operation === '') return;

        const first = Number(firstNumber);
        const current = Number(currentNumber);

        let result;

        switch (operation) {
          case '+':
            result = first + (first * current / 100);
            break;

          case '-':
            result = first - (first * current / 100);
            break;

          case 'x':
            result = first * (current / 100);
            break;

          default:
            return;
        }

        setCurrentNumber(String(result));
        setFirstNumber(String(result)); // mantém encadeamento
    };

    const handleEquals = () => {
      if(firstNumber !== '0'  && operation !== '' && currentNumber !== ''){
        switch(operation){
          case '+':
            handleSum();
            break;
          case '-':
            handleSubtraction();
            break;
          case 'x':
            handleMultiplication();
            break;
          case '/':
            handleDivision();
            break;
          case '%':
            handlePercentage();
            break;
          default:
            break;
        }
      }
    }

  return (
    <Container>
      <Content>
          <Input value={currentNumber}/>
          <Row>
            <Button label="CE" onClick={handleOnClearLast}/>
            <Button label="C" onClick={handleOnClear}/>
            <Button label="/" onClick={handleDivision}/>
            <Button label="x" onClick={handleMultiplication}/>
          </Row>
          <Row>
            <Button label="7" onClick={() => handleAddNumber('7')}/>
            <Button label="8" onClick={() => handleAddNumber('8')}/>
            <Button label="9" onClick={() => handleAddNumber('9')}/>
            <Button label="-" onClick={handleSubtraction}/>
          </Row>
          <Row>
            <Button label="4" onClick={() => handleAddNumber('4')}/>
            <Button label="5" onClick={() => handleAddNumber('5')}/>
            <Button label="6" onClick={() => handleAddNumber('6')}/>
            <Button label="+" onClick={handleSum}/>
          </Row>
          <Row>
            <Button label="1" onClick={() => handleAddNumber('1')}/>
            <Button label="2" onClick={() => handleAddNumber('2')}/>
            <Button label="3" onClick={() => handleAddNumber('3')}/>
            <Button label="=" onClick={handleEquals}/>
          </Row>
          <Row>
            <Button label="%" onClick={handlePercentage}/>
            <Button label="0" onClick={() => handleAddNumber('0')}/>
            <Button label="." onClick={() => handleAddNumber('.')}/>
            <Button label="<" onClick={handleBackspace}/>
          </Row>
      </Content>
    </Container>
  );
}

export default App;
