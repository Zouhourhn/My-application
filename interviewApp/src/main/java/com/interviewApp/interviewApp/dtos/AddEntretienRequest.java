package com.interviewApp.interviewApp.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class AddEntretienRequest {
    private LocalDateTime date;
    private String comment;
    private String lieu;
    private String type;
    private Long applicationId;
}
