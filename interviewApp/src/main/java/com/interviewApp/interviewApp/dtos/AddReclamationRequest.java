package com.interviewApp.interviewApp.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AddReclamationRequest {
    private Long userId;
    private String content;
    private String title;
    private String type;
}
