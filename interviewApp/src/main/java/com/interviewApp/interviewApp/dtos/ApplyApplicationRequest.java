package com.interviewApp.interviewApp.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ApplyApplicationRequest {
    private Long cvId;
    private String comment;
    private Long userId;
    private Long offerId;
}
