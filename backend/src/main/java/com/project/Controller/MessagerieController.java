package com.project.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;
import com.project.Dto.MessagerieDTO;
import com.project.Service.MessagerieService;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("messagerie")
@RequiredArgsConstructor
public class MessagerieController {
    @Autowired
    private MessagerieService messagerieService;


	  @GetMapping
	    public Page<MessagerieDTO> getMessagerie(
              @RequestParam(defaultValue = "0") int page,
              @RequestParam(defaultValue = "10") int size
      )
      {
          Pageable pageable = PageRequest.of(page, size);
	    	return messagerieService.getAllMessagerie(pageable);
	    }

	    @PostMapping
	    public MessagerieDTO addOneMessagerie(@RequestBody MessagerieDTO messagerie)
	    {
		return messagerieService.addOneMessagerie(messagerie);	
	    }

	   

	    @DeleteMapping("/{id}")
	    public void deleteOneMessagerie(@PathVariable long id)
	    {
	    	messagerieService.deleteOneMessagerie(id);	
	    }
}
