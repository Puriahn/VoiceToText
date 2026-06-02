import React, { useState, useRef } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { textActions } from "./../../lib/slices/TextSlice";
import { voiceActions } from "../../lib/slices/VoiceSlice";

function RecordVoice() {
  const dispatch = useDispatch();
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      mediaRecorderRef.current = new MediaRecorder(streamRef.current);

      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);

        dispatch(voiceActions.set(url));
        streamRef.current?.getTracks().forEach((track) => track.stop());

        console.log("Recording stopped");
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Microphone error:", error);
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleRecordButtonClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const testHarfApi = async () => {
    try {
      const formData = new FormData();

      const file = new File([audioBlob], "recording.webm", {
        type: "audio/webm",
      });

      formData.append("media", file);

      const response = await axios.post(
        "https://harf.roshan-ai.ir/api/transcribe_files/",
        formData,
        {
          headers: {
            Authorization: `Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICItYk9Yand3MGFRVGNGVDQxQ29za250UWI3d0s4eGtqMnk1dEdvUG94LTQ0In0.eyJleHAiOjE4MDk5NDA5NTAsImlhdCI6MTc3OTE4MjU1MCwianRpIjoib25ydHJvOjFmY2I4YjQ1LTNkNTYtNDNhNS04NTQ0LTk0ODU4M2QxZjhjMiIsImlzcyI6Imh0dHBzOi8vc3NvLnJvc2hhbi1haS5pci9yZWFsbXMvcm9zaGFuIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6IjczM2M3NzZlLTM2ZDktNDhkOS1hOTZhLTM0MWQyMWJiZjFhZSIsInR5cCI6IkJlYXJlciIsImF6cCI6ImhhcmZfY2xpZW50Iiwic2lkIjoiZWU2ZTNhYmEtNjU1YS00YWVlLWFkZWQtMjVkNjU1OGNkOGJiIiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJkZWZhdWx0LXJvbGVzLXJvc2hhbiIsIm9mZmxpbmVfYWNjZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBncm91cHMtc2NvcGUgcHJvZmlsZSBlbWFpbCIsImVtYWlsX3ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6InRlc3QwMiB0ZXN0MDIiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiJ0ZXN0MDIxIiwiZ2l2ZW5fbmFtZSI6InRlc3QwMiIsImZhbWlseV9uYW1lIjoidGVzdDAyIiwiZW1haWwiOiJ0ZXN0MDIxQGdtYWlsLmNvbSJ9.mkltYHMc8X1A5IWoea-fK4cdNGPHpOgMu5VGJOQ5BQ6RSwkZohL_oE9-u5L46ZbXRIjFwmiF8zCvp44tOcvxsgps6-m9JLziQwgebAOXhHQDQKSo2pc9sIqta77GHbLw-INZENx8y8JlCiOiiOH6LbAMRsMB-8SAQ1FNZRpO55VRgwyY1NVbX7dFTeL5nsJvYlg0PoZxiC0S8c0EJmOebIZxhmvCDQPrMs-FtZjQgtnPlh065AUq0DsJRVadIOko9OMhhlMM1eY8V6RmwGPKrX-bJJPOc7eXCXFP5QYxRt7JlFeoGSEpxaTxoS13mZO8eY7Av72vwwq3k-LEw-rqYA`,
          },
        },
      );

      const text = response?.data?.[0]?.segments?.[0]?.text;

      console.log("TEXT FROM API:", text);

      if (text) {
        dispatch(textActions.set(text));
      }
      alert("Request sent successfully");
    } catch (error) {
      console.log("DATA:", error.response?.data);
      console.log("FULL RESPONSE:", error.response);
    }
  };
  const audioUrl = audioBlob ? URL.createObjectURL(audioBlob) : null;
  console.log(audioUrl);

  return (
    <div>
      <button
        className="border bg-[#01B89F] mt-5 p-2 rounded-full"
        onClick={handleRecordButtonClick}
      >
        {isRecording ? (
          <img
            className="size-8 invert"
            src="https://img.icons8.com/fluency-systems-filled/50/stop.png"
            alt="stop"
          />
        ) : (
          <img
            className="size-8 invert"
            src="https://img.icons8.com/material-sharp/50/microphone.png"
            alt="microphone"
          />
        )}
      </button>
      {!audioBlob && (
        <p className="text-xs text-gray-500 mt-2">
          برای شروع به صحبت، دکمه را فشار دهید متن پیاده شده آن، در اینجا ظاهر
          می‌شود
        </p>
      )}

      {audioBlob && (
        <div style={{ marginTop: "20px" }}>
          <p dir="rtl">صدای ضبط شده:</p>

          <audio controls src={audioUrl} />

          <button onClick={testHarfApi} style={{ marginTop: "10px" }}>
            تست Harf API
          </button>
        </div>
      )}
    </div>
  );
}

export default RecordVoice;
