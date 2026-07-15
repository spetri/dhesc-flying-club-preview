    function WB_ValidateInput()
    {
      with (document.WBCalc)
      {
        return !(isNaN(Number(pilotWeight.value))     ||
                 isNaN(Number(frontpaxWeight.value))  ||
                 isNaN(Number(rearpax1Weight.value))  ||
                 isNaN(Number(rearpax2Weight.value))  ||
                 isNaN(Number(fuelWeight.value))      ||
                 isNaN(Number(baggage1Weight.value))  ||
				 isNaN(Number(baggage2Weight.value)));
      }
    }

    function WB_Plotmax(weight, moment)
    {
      // Left-margin on the graph is 79 pixels...
      var x = Math.round(79 + ((moment - 50000) / 64000) *513) - 15;
      var y = 336 - Math.round(((weight - 1500) / 900) * 310) - 15;
      var xpos = x + "px";
	  var ypos = y + "px";

	  with (document.images.maxcrossHairImage.style)
	  {
	    left = xpos;
	    top  = ypos;
	   	visibility = "visible";
	  }
    }

    function WB_Plotzero(weight, moment)
    {
      // Left-margin on the graph is 79 pixels...
      var x = Math.round(79 + ((moment - 50000) / 64000) *513) - 15 - 81;
      var y = 336 - Math.round(((weight - 1500) / 900) * 310) - 15;
      var xpos = x + "px";
	  var ypos = y + "px";

	  with (document.images.zerocrossHairImage.style)
	  {
	    left = xpos;
	    top  = ypos;
	   	visibility = "visible";
	  }
    }

	function WB_Fuelbutton ( answer )
	{
	  with (document.WBCalc)
	  {
	    switch ( answer )
        {
	      case "auto":
	        document.getElementById("fuelVolume").disabled=true ;
	        WB_Calculate () ;
	        break

	      case "input":
	        document.getElementById("fuelVolume").disabled=false ;
	        break
	    }
	  }
	}

    function WB_MaxMinMomentNormal ( ACweight )
    {
      var i, j
      var min, max
      var slope, intercept
      var miny = new Array ;
      var minx = new Array ;
      var maxy = new Array ;
      var maxx = new Array ;
      miny[0] = 0    ;  minx[0] = 0 ;
	  miny[1] = 1500 ;  minx[1] = 52.5 ;
      miny[2] = 1950 ;  minx[2] = 68.0 ;
      miny[3] = 2300 ;  minx[3] = 88.5 ;
      maxy[1] = 1500 ;  maxx[1] = 70.5 ;
      maxy[2] = 2300 ;  maxx[2] = 109.0 ;
      
      if ( ACweight < 1950 )  
         { i = 1; }
      else
         { i = 2; }
         
      j = i++ ;
      slope = (miny[j] - miny[i])/(minx[j] - minx[i]) ;
      intercept = miny[i] - slope*minx[i] ;
      min = 1000*( ACweight - intercept ) / slope ;

      slope = (maxy[2] - maxy[1])/(maxx[2] - maxx[1]) ;
      intercept = ( maxy[1] - slope*maxx[1] )
      max = 1000*( ACweight - intercept ) / slope ;
     
	  return { min:min, max:max }
	  
    }

    function WB_MaxMinMomentUtility ( ACweight )
    {
      var i, j
      var min, max
      var slope, intercept
      var miny = new Array ;
      var minx = new Array ;
      var maxy = new Array ;
      var maxx = new Array ;
      miny[0] = 0    ;  minx[0] = 0 ;
	  miny[1] = 1500 ;  minx[1] = 52.5 ;
      miny[2] = 1950 ;  minx[2] = 68.0 ;
      miny[3] = 2000 ;  minx[3] = 70.9 ;
      maxy[1] = 1500 ;  maxx[1] = 60.5 ;
      maxy[2] = 2000 ;  maxx[2] = 81.0 ;

      if ( ACweight < 1950 )  
         { i = 1; }
      else
         { i = 2; }
         
      j = i++ ;
      slope = (miny[j] - miny[i])/(minx[j] - minx[i]) ;
      intercept = miny[i] - slope*minx[i] ;
      min = 1000*( ACweight - intercept ) / slope ;

      slope = (maxy[2] - maxy[1])/(maxx[2] - maxx[1]) ;
      intercept = ( maxy[1] - slope*maxx[1] )
      max = 1000*( ACweight - intercept ) / slope ;
     
	  return { min:min, max:max }
	  
    }
	
	
	function WB_CheckMoment( ACWeight, ACMoment, mtow )
	{
	  var answer = false ;

	  if ( mtow == 2300 )
		  var moment=WB_MaxMinMomentNormal ( ACWeight );
	  else
	      var moment=WB_MaxMinMomentUtility ( ACWeight );
	  
//	  alert ('mtow=' + mtow.toString() + ' min=' + (Math.round(moment.min)).toString() + '  max=' + (Math.round(moment.max)).toString());    
      if ( moment.min <= ACMoment && ACMoment <= moment.max ) answer = true;
      
      return answer ;
    }
		
	
    function WB_Calculate()
    {

      var maxfuelVolume = 38;
      var maxfuelWeight = maxfuelVolume * 6;
      var unuseableFuel = 4;
      var WeightFlags = new Array;
      var MomentFlags = new Array;
      with (document.WBCalc)
      {
      
      
        zerototalWeight.value = WB_ValidateInput() ?
          (Number(emptyWeight.value) +
           Number(oilWeight.value)  +
           Number(pilotWeight.value)  +
           Number(frontpaxWeight.value) +
           Number(rearpax1Weight.value)  +
           Number(rearpax2Weight.value)  +
           Number(baggage1Weight.value)  +
		   Number(baggage2Weight.value)).toString() : "???";

        var mtow = Number(operation_mode.value)

        var fuel  = Math.min((mtow - Number(zerototalWeight.value)),maxfuelWeight);
		if (fuel < 0 ) fuel = 0;

//alert ( document.getElementById("fuelRadio").value );

        if ( fuelRadioAuto.checked )
		  {  
             fuelWeight.value = fuel.toString();
		     fuelVolume.value = (Math.round(fuel/6*10)/10).toString(); 
		   }
		else
		  {
		     fuelWeight.value = (6*Number(fuelVolume.value)).toString();
		   }
		   
		fuelPercent.value = (Math.round((Number(fuelVolume.value)+unuseableFuel)/
		                    (maxfuelVolume+unuseableFuel)*1000)/10).toString();
 
        if ( Number(fuelVolume.value) > maxfuelVolume )  
           { document.getElementById("fuelVolume").style.background="red";
             document.getElementById("fuelVolume").style.color="white"; 
			 alert ( "Maximum useable fuel capacity of "+maxfuelVolume+" gal exceeded!")}
        else
           { document.getElementById("fuelVolume").style.background="white";
             document.getElementById("fuelVolume").style.color="black"; }


        maxtotalWeight.value = WB_ValidateInput() ?
          (Number(emptyWeight.value) +
           Number(oilWeight.value)  +
           Number(pilotWeight.value)  +
           Number(frontpaxWeight.value) +
           Number(rearpax1Weight.value)  +
           Number(rearpax2Weight.value)  +
           Number(fuelWeight.value)  +
           Number(baggage1Weight.value)  +
		   Number(baggage2Weight.value)).toString() : "???";

        emptyMoment.value =
          (Math.round(Number(emptyWeight.value)   * Number(emptyLever.value))).toString();
        oilMoment.value =
          (Math.round(Number(oilWeight.value)   * Number(oilLever.value))).toString();
        pilotMoment.value =
          (Math.round(Number(pilotWeight.value)   * Number(pilotLever.value))).toString();
        frontpaxMoment.value =
          (Math.round(Number(frontpaxWeight.value)   * Number(frontpaxLever.value))).toString();
        rearpax1Moment.value =
          (Math.round(Number(rearpax1Weight.value)    * Number(rearpax1Lever.value))).toString();
        rearpax2Moment.value =
          (Math.round(Number(rearpax2Weight.value)    * Number(rearpax2Lever.value))).toString();
        fuelMoment.value =
          (Math.round(Number(fuelWeight.value)    * Number(fuelLever.value))).toString();
        baggage1Moment.value =
          (Math.round(Number(baggage1Weight.value) * Number(baggage1Lever.value))).toString();
        baggage2Moment.value =
          (Math.round(Number(baggage2Weight.value) * Number(baggage2Lever.value))).toString();

        maxtotalMoment.value =
          (Number(emptyMoment.value) +
           Number(oilMoment.value)  +
           Number(pilotMoment.value) +
           Number(frontpaxMoment.value) +
           Number(rearpax1Moment.value)  +
           Number(rearpax2Moment.value)  +
           Number(fuelMoment.value)  +
           Number(baggage1Moment.value)  +
           Number(baggage2Moment.value)).toString();

        zerototalMoment.value =
          (Number(emptyMoment.value) +
           Number(oilMoment.value)  +
           Number(pilotMoment.value) +
           Number(frontpaxMoment.value) +
           Number(rearpax1Moment.value)  +
           Number(rearpax2Moment.value)  +
           Number(baggage1Moment.value)  +
           Number(baggage2Moment.value)).toString();

        // Show the crosshair on the graph...
        if (!(isNaN(Number(maxtotalWeight.value))|isNaN(Number(maxtotalMoment.value)))) 
		    WB_Plotmax(Number(maxtotalWeight.value), Number(maxtotalMoment.value)); 
		else
		    document.images.maxcrossHairImage.style.visibility = "hidden";
		if (!(isNaN(Number(zerototalWeight.value))|isNaN(Number(zerototalMoment.value)))) 
            WB_Plotzero(Number(zerototalWeight.value), Number(zerototalMoment.value));
        else
            document.images.zerocrossHairImage.style.visibility = "hidden";

        if (!(isNaN(Number(maxtotalWeight.value))|isNaN(Number(maxtotalMoment.value)))) 
        {
		    if (!WB_CheckMoment(Number(maxtotalWeight.value),Number(maxtotalMoment.value),mtow))
			{
			 for (i=1;i<=10;i++)
			    { MomentFlags[i] = true; }
//			 alert ("Total Aircraft Moment is outside of the envelope!q	1");
             }
            else 
			{
			 for (i=1;i<=10;i++)  
			   { MomentFlags[i] = false; }   
			}
        }

		if (!(isNaN(Number(zerototalWeight.value))|isNaN(Number(zerototalMoment.value)))) 
		{
		    if (!WB_CheckMoment(Number(zerototalWeight.value),Number(zerototalMoment.value),mtow))
			{
			 for (i=1;i<=10;i++)
			    { MomentFlags[i] = MomentFlags[i] || true; }
//			 alert ("Total Aircraft Moment is outside of the envelope!");
            }
            else 
			{
			 for (i=1;i<=10;i++)  
			   { MomentFlags[i] = MomentFlags[i] || false; }   
			}
        }
        
//        if (Number(pilotWeight.value)+Number(frontpaxWeight.value) > 400 )  
//          { WeightFlags[4]=true; WeightFlags[5]=true;}
//       else
//           { WeightFlags[4]=false; WeightFlags[5]=false; }
// 
//        if (Number(rearpax1Weight.value)+Number(rearpax2Weight.value) > 400 )  
//          { WeightFlags[6]=true; WeightFlags[7]=true;}
//       else
//          { WeightFlags[6]=false; WeightFlags[7]=false; }
 
        if (Number(baggage1Weight.value) > 120 )  
           { WeightFlags[8]=true;}
        else
           { WeightFlags[8]=false; }

        if (Number(baggage2Weight.value) > 50 )  
           { WeightFlags[9]=true;}
        else
           { WeightFlags[9]=false;}
 
        if ((Number(baggage1Weight.value)+Number(baggage2Weight.value)) > 120 
		     && Number(baggage1Weight.value)>0 && Number(baggage2Weight.value)>0)  
           { WeightFlags[8]=true;WeightFlags[9]=true;}
        else
           { WeightFlags[8]=WeightFlags[8]||false;WeightFlags[9]=WeightFlags[9]||false; }

        if (!(isNaN(Number(maxtotalWeight.value)))) 
        {
		   if ( Number(maxtotalWeight.value) > mtow )
           {
             for (i=1;i<=10;i++)
			    {  WeightFlags[i]=true; }
//             alert ("Total Aircraft Weight exceeds Maximum Takeoff Weight!");
           }
           else 
		      for (i=1;i<=10;i++)
                 { WeightFlags[i] = false || WeightFlags[i] }                  
        }
		 
		WB_ColourWeights ( "red", "red", "white" , "white", "#F2F2F2", "black", WeightFlags);
	    WB_ColourMoments ( "red", "white" , "#F2F2F2", "black", MomentFlags);
	

//        if (Number(pilotWeight.value)+Number(frontpaxWeight.value) > 400 )  
//		   alert ( "Maximum weight of Pilot & Front Pax (400 lb) exceeded!")

//        if (Number(rearpax1Weight.value)+Number(rearpax2Weight.value) > 400 )  
//		   alert ( "Maximum weight of Rear Pax (400 lb) exceeded!")
 
        if (Number(baggage1Weight.value) > 120 )  
		   alert ( "Maximum weight of Baggage Area 1 (120 lb) exceeded!")

        if (Number(baggage2Weight.value) > 50 )  
           alert ( "Maximum weight of Baggage Area 2 (50 lb) exceeded!")
            
        if ((Number(baggage1Weight.value)+Number(baggage2Weight.value)) > 120 
		     && Number(baggage1Weight.value)>0 && Number(baggage2Weight.value)>0)
		   alert ( "Maximum weight of Baggage Areas 1 & 2 (120 lb) exceeded!")

      }
    }

    function WB_ColourMoments ( bg1, text1, bg2, text2, Flags)
    {
      var i, bg, text
      with (document.WBCalc)
      {   
        for (i=1;i<=10;i++)
        {
		  if (Flags[i]) 
		    { bg=bg1; text=text1; }
		  else
		    { bg=bg2; text=text2; }

		  switch (i)
		    {
		    case 3:
              document.getElementById("fuelMoment").style.background = bg;
              document.getElementById("fuelMoment").style.color = text; 
              break;
            
            case 4:
              document.getElementById("pilotMoment").style.background = bg;
              document.getElementById("pilotMoment").style.color = text; 
              break;
              
            case 5:
	          document.getElementById("frontpaxMoment").style.background = bg;
              document.getElementById("frontpaxMoment").style.color = text;
              break;
              
            case 6:
              document.getElementById("rearpax1Moment").style.background = bg;
              document.getElementById("rearpax1Moment").style.color = text;
              break;
            
			case 7:  
              document.getElementById("rearpax2Moment").style.background = bg;
              document.getElementById("rearpax2Moment").style.color = text;
              break;
              
            case 8:
              document.getElementById("baggage1Moment").style.background = bg;
              document.getElementById("baggage1Moment").style.color = text;
              break;
              
            case 9:
              document.getElementById("baggage2Moment").style.background = bg;
              document.getElementById("baggage2Moment").style.color = text;
              break;
            
			case 10:  
		      document.getElementById("maxtotalMoment").style.background = bg;
              document.getElementById("maxtotalMoment").style.color = text;
              break;
              
            }
         }
      }
    }


    function WB_ColourWeights ( bg1, bgtotal1, text1, bg2, bgtotal2, text2, Flags)
    {
      var i, bg, bgtotal, text
      with (document.WBCalc)
      {   
        for (i=1;i<=10;i++)
        {
		  if (Flags[i]) 
		    { bg=bg1; bgtotal=bgtotal1; text=text1; }
		  else
		    { bg=bg2; bgtotal=bgtotal2; text=text2; }

		  switch (i)
		    {
		    case 3:
	          document.getElementById("fuelWeight").style.background = bgtotal;
              document.getElementById("fuelWeight").style.color = text;
		    
		    case 4:
		      document.getElementById("pilotWeight").style.background = bg;
              document.getElementById("pilotWeight").style.color = text; 
              break;
              
            case 5:
		      document.getElementById("frontpaxWeight").style.background = bg;
              document.getElementById("frontpaxWeight").style.color = text;
              break;
              
            case 6:
              document.getElementById("rearpax1Weight").style.background = bg;
              document.getElementById("rearpax1Weight").style.color = text;
              break;
              
            case 7:  
              document.getElementById("rearpax2Weight").style.background = bg;
              document.getElementById("rearpax2Weight").style.color = text;
              break;
              
            case 8:
              document.getElementById("baggage1Weight").style.background = bg;
              document.getElementById("baggage1Weight").style.color = text;
              break;
              
            case 9:
              document.getElementById("baggage2Weight").style.background = bg;
              document.getElementById("baggage2Weight").style.color = text;
              break;
              
            case 10:
	          document.getElementById("maxtotalWeight").style.background = bgtotal;
              document.getElementById("maxtotalWeight").style.color = text;
              break;
            }
         }
      }
    }

    function WB_Reset()
    {
    
      var maxfuelVolume = 48;
      var maxfuelWeight = maxfuelVolume * 6;
    
      with (document.WBCalc)
      {
        // Set the fields to their default values...
        emptyWeight.value   = "1440.0";
        oilWeight.value  =  "15";
        pilotWeight.value   = "";
        frontpaxWeight.value    = "";
        rearpax1Weight.value    = "";
        rearpax2Weight.value    = "";
        fuelWeight.value    = "";  // Full fuel by default
        fuelVolume.value    = "";
        fuelPercent.value    = "";
        baggage1Weight.value = "";
        baggage2Weight.value = "";

        emptyLever.value    = "40.636";
        oilLever.value    = "-13.333";
        pilotLever.value    = "37.";
        frontpaxLever.value    = "37.";
        rearpax1Lever.value     = "73.";
        rearpax2Lever.value     = "73.";
        fuelLever.value     = "48.148";
        baggage1Lever.value  = "95";
        baggage2Lever.value  = "123.";
        
        fuelRadioAuto.checked    = true;
        fuelRadioInput.checked    = false;
	    document.getElementById("fuelVolume").disabled=true ;
	    document.getElementById("operation_mode").selectedIndex=0;
    }

      // Hide the crosshair on the graph...
//      document.images.crossHairImage.style.visibility = "hidden";

      // Calculate based on empty values...
      WB_Calculate();
    }
