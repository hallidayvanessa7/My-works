//package com.example.guessa
//
//import android.os.Bundle
//import androidx.activity.ComponentActivity
//import androidx.activity.compose.setContent
//import androidx.activity.enableEdgeToEdge
//import androidx.compose.foundation.layout.Arrangement
//import androidx.compose.foundation.layout.Column
//import androidx.compose.foundation.layout.fillMaxSize
//import androidx.compose.foundation.layout.padding
//import androidx.compose.material3.OutlinedTextField
//import androidx.compose.material3.Text
//import androidx.compose.runtime.Composable
//import androidx.compose.runtime.getValue
//import androidx.compose.runtime.mutableStateOf
//import androidx.compose.runtime.remember
//import androidx.compose.runtime.setValue
//import androidx.compose.ui.Alignment
//import androidx.compose.ui.Modifier
//import androidx.compose.ui.tooling.preview.Preview
//import androidx.compose.ui.unit.dp
//import com.example.guessa.ui.theme.GuessaTheme
//
//class MainActivity : ComponentActivity() {
//    override fun onCreate(savedInstanceState: Bundle?) {
//        super.onCreate(savedInstanceState)
//        enableEdgeToEdge()
//        setContent {
//            GuessaTheme {
//                DisplayUI()
//            }
//        }
//    }
//}
//
//@Composable
//fun DisplayUI(modifier: Modifier = Modifier) {
//
//    var userGuess by remember { mutableStateOf("") }
//
//
//    Column(
//        verticalArrangement = Arrangement.Center,
//        horizontalAlignment = Alignment.CenterHorizontally,
//        modifier = Modifier
//            .fillMaxSize()
//            .padding(16.dp)
//    ) {
//        Text(
//            "Welcome! Guess The Number"
//        )
//
//        OutlinedTextField(
//            value = userGuess,
//            onValueChange = { userGuess = it },
//            label = {
//                Text("Enter Your Guess")
//            },
//            singleLine = true
//        )
//
//        if (userGuess.isNotEmpty()) {
//            Text(
//                checkGuess(userGuess.toInt()),
//                modifier = Modifier.padding(16.dp)
//            )
//        }
//    }
//}
//
//        fun checkGuess(number: Int): String {
//            val randomNumber = (1..10).random()
//
//            return if (number == randomNumber) {
//                "You Guessed it Right!"
//            } else {
//                "Sorry The Number is $randomNumber, Try Again"
//            }
//        }
//
//@Preview(showBackground = true)
//@Composable
//fun UIPreview() {
//    GuessaTheme {
//        DisplayUI()
//    }
//}
