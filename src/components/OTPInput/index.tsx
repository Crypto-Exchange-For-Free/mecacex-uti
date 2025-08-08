import * as React from 'react';

export interface OTPInputProps {
  handleChangeInput: (value: string) => void;
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  length?: number;
}

export const OTPInput: React.FC<OTPInputProps> = ({ handleChangeInput, onKeyPress, length = 6 }) => {
  const [otp, setOtp] = React.useState<string[]>(Array(length).fill(''));
  const inputs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    handleChangeInput(otp.join(''));
  }, [otp, handleChangeInput]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;

    if (value.match(/^\d$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < length - 1 && inputs.current[index + 1]) {
        inputs.current[index + 1]?.focus();
      }
    } else if (value === '') {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);

      if (index > 0 && otp[index] === '') {
        if (inputs.current[index - 1]) {
          inputs.current[index - 1]?.focus();
        }
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').slice(0, length).split('');
    const newOtp = [...otp];
    pasteData.forEach((char, index) => {
      if (index < length) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);

    const nextIndex = pasteData.length >= length ? length - 1 : pasteData.length;
    if (inputs.current[nextIndex]) {
      inputs.current[nextIndex]?.focus();
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      {otp.map((_, index) => (
        <input
          onKeyPress={onKeyPress}
          key={index}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={otp[index]}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          ref={(el) => (inputs.current[index] = el)}
          style={{
            width: '45px',
            height: '55px',
            margin: '0 5px',
            textAlign: 'center',
            fontSize: '18px',
            border: 'none',
            borderRadius: '7px',
            outline: 'none',
            color:"#fff",
            backgroundColor:"#607d7e"
          }}
        />
      ))}
    </div>
  );
};
