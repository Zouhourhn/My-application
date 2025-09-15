package com.interviewApp.interviewApp.exception;

public class AccountNotActiveException extends RuntimeException{

    public AccountNotActiveException(String message) {
        super(message);
    }
}
